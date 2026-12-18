import { Injectable, computed, signal } from '@angular/core';
import employeesJson from '../../data/employees.json';
import { angels, type Angel } from './site.data';
import { todayStr } from './time.util';

export interface EmployeeAccount {
  id: string;
  /** Legal/full name — used on the employee login panel */
  realName: string;
  /** Stage name shown to clients (schedule, booking, home) */
  alias: string;
  password: string;
  /** WhatsApp number used for OTP verification */
  phone?: string;
  email?: string;
  /** Home address */
  address?: string;
  /** ID document type code: passport | id_card | permit | other */
  idType?: string;
  /** ID document number */
  idNumber?: string;
  /** PESEL number */
  pesel?: string;
  /** true = admin-issued temporary password; employee must set a new one via OTP */
  mustChangePassword?: boolean;
  /** Employment start date (YYYY-MM-DD) */
  startDate?: string;
  /** Employment end date (YYYY-MM-DD) — set when the admin terminates the login */
  endDate?: string;
}

const STORAGE_KEY = 'vr_employees';

const EXTRA_PHOTOS = [
  'linear-gradient(135deg,#4a1f3d,#8a4a7a)',
  'linear-gradient(135deg,#1f3d4a,#4a7a8a)',
  'linear-gradient(135deg,#3d3d1f,#8a8a4a)',
  'linear-gradient(135deg,#3d1f1f,#8a4a4a)',
  'linear-gradient(135deg,#2a1f3d,#5a4a9a)',
];

/**
 * Employee login accounts. Seeded from src/data/employees.json, then overlaid
 * with admin edits persisted in localStorage — same pattern as ScheduleStore.
 *
 * Accounts have a realName (HR record) and an alias (public/client-facing
 * name). Terminating an account sets its endDate — it stays visible in
 * `history` but can no longer log in or appear in the client portal.
 * Demo-grade: credentials ship in the bundle, replace with a backend later.
 */
@Injectable({ providedIn: 'root' })
export class EmployeeStore {
  private readonly all = signal<EmployeeAccount[]>(this.load());

  /** Active (non-terminated) accounts */
  readonly accounts = computed(() => this.all().filter((a) => !a.endDate));

  /**
   * Full employment history — every account ever registered.
   * Current employees appear with no endDate; terminated ones keep theirs.
   */
  readonly history = computed(() =>
    [...this.all()].sort(
      (a, b) =>
        (b.endDate ?? '').localeCompare(a.endDate ?? '') ||
        a.realName.localeCompare(b.realName)
    )
  );

  /** IDs of terminated accounts */
  readonly terminatedIds = computed(
    () => new Set(this.all().filter((a) => a.endDate).map((a) => a.id))
  );

  isTerminated(id: string): boolean {
    return this.terminatedIds().has(id);
  }

  /**
   * All bookable staff: profile Angels from site.data (minus terminated
   * employee-accounts) plus active admin-registered employees (staffOnly).
   */
  readonly staff = computed<Angel[]>(() => {
    const terminated = this.terminatedIds();
    const base = angels.filter((a) => !terminated.has(a.id));
    const extra = this.accounts()
      .filter((a) => !angels.some((x) => x.id === a.id))
      .map((a) => this.toAngel(a));
    return [...base, ...extra];
  });

  private load(): EmployeeAccount[] {
    let raw: unknown = null;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) raw = JSON.parse(saved);
    } catch {
      // corrupted storage — fall back to file defaults
    }
    if (!Array.isArray(raw)) raw = employeesJson;
    return (raw as Record<string, unknown>[]).map((e) => this.normalize(e));
  }

  /** Accepts both the new shape (realName/alias) and legacy { name } entries */
  private normalize(e: Record<string, unknown>): EmployeeAccount {
    const legacyName = (e['name'] as string) ?? '';
    const realName = (e['realName'] as string) ?? legacyName;
    return {
      id: e['id'] as string,
      realName,
      alias: (e['alias'] as string) ?? realName,
      password: e['password'] as string,
      phone: e['phone'] as string | undefined,
      email: e['email'] as string | undefined,
      address: e['address'] as string | undefined,
      idType: e['idType'] as string | undefined,
      idNumber: e['idNumber'] as string | undefined,
      pesel: e['pesel'] as string | undefined,
      mustChangePassword: e['mustChangePassword'] as boolean | undefined,
      startDate: e['startDate'] as string | undefined,
      // legacy field: deletedAt (ISO) → endDate (YYYY-MM-DD)
      endDate: (e['endDate'] as string | undefined) ??
        ((e['deletedAt'] as string | undefined)?.slice(0, 10) || undefined),
    };
  }

  private persist(list: EmployeeAccount[]): void {
    this.all.set(list);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  find(id: string | null): EmployeeAccount | undefined {
    return this.accounts().find((a) => a.id === id);
  }

  private exists(id: string): boolean {
    return this.all().some((a) => a.id === id) || angels.some((a) => a.id === id);
  }

  private uniqueId(name: string): string {
    const base =
      name
        .toLowerCase()
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '') || 'employee';
    let id = base;
    let i = 2;
    while (this.exists(id)) id = `${base}-${i++}`;
    return id;
  }

  add(data: {
    realName: string;
    alias: string;
    password: string;
    phone?: string;
    email?: string;
    address?: string;
    idType?: string;
    idNumber?: string;
    pesel?: string;
    startDate?: string;
  }): EmployeeAccount {
    const realName = data.realName.trim();
    const clean = (v?: string) => v?.trim() || undefined;
    const account: EmployeeAccount = {
      id: this.uniqueId(realName),
      realName,
      alias: clean(data.alias) || realName,
      password: data.password,
      // Admin-issued password is temporary — the employee must replace it via OTP
      mustChangePassword: true,
      phone: clean(data.phone),
      email: clean(data.email),
      address: clean(data.address),
      idType: clean(data.idType),
      idNumber: clean(data.idNumber),
      pesel: clean(data.pesel),
      startDate: clean(data.startDate) ?? todayStr(),
    };
    this.persist([...this.all(), account]);
    return account;
  }

  /** Terminate — the account gets an end date, loses access, and stays in history */
  archive(id: string, endDate: string): void {
    this.persist(
      this.all().map((a) => (a.id === id ? { ...a, endDate } : a))
    );
  }

  restore(id: string): void {
    this.persist(this.all().map((a) => (a.id === id ? { ...a, endDate: undefined } : a)));
  }

  /** Update an employee's password (and optionally store their WhatsApp number). Clears the temporary-password flag. */
  updatePassword(id: string, password: string, phone?: string): void {
    this.persist(
      this.all().map((a) =>
        a.id === id
          ? { ...a, password, mustChangePassword: false, ...(phone ? { phone } : {}) }
          : a
      )
    );
  }

  resetDefaults(): void {
    localStorage.removeItem(STORAGE_KEY);
    this.all.set((employeesJson as Record<string, unknown>[]).map((e) => this.normalize(e)));
  }

  private toAngel(a: EmployeeAccount): Angel {
    const sum = [...a.id].reduce((n, c) => n + c.charCodeAt(0), 0);
    return {
      id: a.id,
      name: a.alias,
      age: 0,
      about: { pl: '', en: '' },
      specs: { pl: [], en: [] },
      photo: EXTRA_PHOTOS[sum % EXTRA_PHOTOS.length],
      staffOnly: true,
    };
  }
}
