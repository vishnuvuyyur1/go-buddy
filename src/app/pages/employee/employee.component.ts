import { Component, computed, effect, inject, signal } from '@angular/core';
import { LangService, type I18nKey } from '../../core/lang.service';
import { EmployeeStore } from '../../core/employee.store';
import { OtpService } from '../../core/otp.service';
import { ScheduleStore, type Shift } from '../../core/schedule.store';
import { scheduleWindow } from '../../core/time.util';
import type { WindowDate } from '../../core/time.util';

// 10:00–23:00 in 30-min steps
const TIME_OPTIONS: string[] = (() => {
  const out: string[] = [];
  for (let m = 10 * 60; m <= 23 * 60; m += 30) {
    out.push(`${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`);
  }
  return out;
})();

const DAY_KEYS: I18nKey[] = [
  'schedule.day.mon',
  'schedule.day.tue',
  'schedule.day.wed',
  'schedule.day.thu',
  'schedule.day.fri',
  'schedule.day.sat',
  'schedule.day.sun',
];

const SESSION_KEY = 'vr_employee';

@Component({
  selector: 'app-employee',
  templateUrl: './employee.component.html',
  styleUrl: './employee.component.css',
})
export class EmployeeComponent {
  protected readonly lang = inject(LangService);
  protected readonly store = inject(ScheduleStore);
  protected readonly empStore = inject(EmployeeStore);
  protected readonly otp = inject(OtpService);
  protected readonly employees = this.empStore.accounts;
  protected readonly timeOptions = TIME_OPTIONS;
  // Two editable weeks: current (Mon–Sun) + next (Mon–Sun)
  private readonly window = scheduleWindow();
  protected readonly weeks: WindowDate[][] = [this.window.slice(0, 7), this.window.slice(7)];

  protected readonly step = signal<'login' | 'panel'>('login');
  protected readonly employeeId = signal<string | null>(null);
  protected readonly password = signal('');
  protected readonly loginError = signal(false);
  protected readonly draft = signal<Record<string, Shift | null>>({});
  protected readonly saved = signal(false);
  protected readonly timeError = signal(false);

  // Change-password flow (OTP to WhatsApp, then new password)
  protected readonly pwOpen = signal(false);
  protected readonly pwContact = signal('');
  protected readonly pwCode = signal('');
  protected readonly pwNew = signal('');
  protected readonly pwConfirm = signal('');
  protected readonly pwDone = signal(false);
  protected readonly pwError = signal(false);

  constructor() {
    const saved = sessionStorage.getItem(SESSION_KEY);
    if (saved && this.empStore.accounts().some((a) => a.id === saved)) {
      this.employeeId.set(saved);
      this.initDraft(saved);
      this.step.set('panel');
    }
    // If the account is terminated while logged in, end the session immediately
    effect(() => {
      const id = this.employeeId();
      if (this.step() === 'panel' && id && !this.empStore.find(id)) {
        this.logout();
      }
    });
  }

  protected selectedEmployee() {
    return this.empStore.find(this.employeeId()) ?? null;
  }

  // Admin-issued temporary password — schedule stays locked until it's changed
  protected readonly mustChangePw = computed(
    () => !!this.empStore.find(this.employeeId())?.mustChangePassword
  );

  protected dayName(idx: number): string {
    return this.lang.t(DAY_KEYS[idx]);
  }

  protected shiftOf(date: string): Shift | null {
    return this.draft()[date] ?? null;
  }

  protected isWorking(date: string): boolean {
    return this.draft()[date] != null;
  }

  protected login(): void {
    const account = this.empStore.find(this.employeeId());
    if (account && this.password() === account.password) {
      sessionStorage.setItem(SESSION_KEY, account.id);
      this.initDraft(account.id);
      this.step.set('panel');
      this.loginError.set(false);
    } else {
      this.loginError.set(true);
    }
  }

  private initDraft(id: string): void {
    const week: Record<string, Shift | null> = {};
    for (const days of this.weeks) {
      for (const day of days) {
        const s = this.store.shiftForDate(day.str, id);
        week[day.str] = s ? { ...s } : null;
      }
    }
    this.draft.set(week);
    this.saved.set(false);
    this.timeError.set(false);
  }

  protected toggleDay(date: string, working: boolean): void {
    const next = { ...this.draft() };
    if (working) {
      next[date] = next[date] ?? { start: '10:00', end: '18:00' };
    } else {
      next[date] = null;
    }
    this.draft.set(next);
    this.saved.set(false);
  }

  protected setTime(date: string, field: 'start' | 'end', value: string): void {
    const shift = this.draft()[date];
    if (!shift) return;
    const next = { ...this.draft(), [date]: { ...shift, [field]: value } };
    this.draft.set(next);
    this.saved.set(false);
    this.timeError.set(false);
  }

  protected endOptionsFor(date: string): string[] {
    const shift = this.draft()[date];
    if (!shift) return TIME_OPTIONS;
    return TIME_OPTIONS.filter((t) => t > shift.start);
  }

  protected save(): void {
    const id = this.employeeId();
    if (!id) return;
    // Past dates are read-only — never persist changes to them
    const editable = new Set(
      this.weeks.flat().filter((d) => !d.isPast).map((d) => d.str)
    );
    const week: Record<string, Shift | null> = {};
    for (const [date, shift] of Object.entries(this.draft())) {
      if (editable.has(date)) week[date] = shift;
      if (shift && shift.end <= shift.start) {
        this.timeError.set(true);
        return;
      }
    }
    this.store.setWeekFor(id, week);
    this.saved.set(true);
    this.timeError.set(false);
  }

  protected resetDefaults(): void {
    this.store.resetToDefaults();
    const id = this.employeeId();
    if (id) this.initDraft(id);
  }

  protected openPw(): void {
    this.otp.reset();
    this.pwContact.set('');
    this.pwCode.set('');
    this.pwNew.set('');
    this.pwConfirm.set('');
    this.pwDone.set(false);
    this.pwError.set(false);
    this.pwOpen.set(true);
  }

  protected closePw(): void {
    this.pwOpen.set(false);
    this.otp.reset();
    this.pwDone.set(false);
    this.pwError.set(false);
  }

  protected sendPwCode(): void {
    if (this.otp.send(this.pwContact())) {
      this.pwCode.set('');
    }
  }

  protected verifyPwCode(): void {
    if (this.otp.verify(this.pwCode())) {
      this.pwCode.set('');
    }
  }

  protected resendPwCode(): void {
    this.otp.resend();
    this.pwCode.set('');
  }

  protected savePw(): void {
    const id = this.employeeId();
    if (!id) return;
    if (this.pwNew().length < 4 || this.pwNew() !== this.pwConfirm()) {
      this.pwError.set(true);
      return;
    }
    this.empStore.updatePassword(id, this.pwNew(), this.otp.contact());
    this.pwDone.set(true);
    this.pwError.set(false);
    this.pwNew.set('');
    this.pwConfirm.set('');
  }

  protected logout(): void {
    sessionStorage.removeItem(SESSION_KEY);
    this.step.set('login');
    this.employeeId.set(null);
    this.password.set('');
  }
}
