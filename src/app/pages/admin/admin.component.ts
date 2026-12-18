import { Component, inject, signal } from '@angular/core';
import { LangService, type I18nKey } from '../../core/lang.service';
import { EmployeeStore, type EmployeeAccount } from '../../core/employee.store';
import { OtpService } from '../../core/otp.service';
import { ScheduleStore } from '../../core/schedule.store';
import { todayStr } from '../../core/time.util';
import adminJson from '../../../data/admin.json';

const SESSION_KEY = 'vr_admin';
const AUTH_KEY = 'vr_admin_auth';

const ID_TYPES = ['passport', 'id_card', 'permit', 'other'] as const;

interface AdminAuth {
  password: string;
  phone?: string;
}

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css',
})
export class AdminComponent {
  protected readonly lang = inject(LangService);
  protected readonly empStore = inject(EmployeeStore);
  protected readonly otp = inject(OtpService);
  private readonly schedStore = inject(ScheduleStore);

  // Effective admin password: localStorage override ?? file default
  protected readonly adminPassword = signal(this.loadAuth().password);

  protected readonly step = signal<'login' | 'panel'>('login');
  protected readonly password = signal('');
  protected readonly loginError = signal(false);

  // Change-password flow (OTP to WhatsApp, then new password)
  protected readonly pwOpen = signal(false);
  protected readonly pwContact = signal('');
  protected readonly pwCode = signal('');
  protected readonly pwNew = signal('');
  protected readonly pwConfirm = signal('');
  protected readonly pwDone = signal(false);
  protected readonly pwError = signal(false);

  protected readonly newRealName = signal('');
  protected readonly newAlias = signal('');
  protected readonly newPassword = signal('');
  protected readonly newPhone = signal('');
  protected readonly newEmail = signal('');
  protected readonly newAddress = signal('');
  protected readonly newIdType = signal('');
  protected readonly newIdNumber = signal('');
  protected readonly newPesel = signal('');
  protected readonly newStartDate = signal(todayStr());
  protected readonly addError = signal(false);
  protected readonly lastAdded = signal<EmployeeAccount | null>(null);

  protected readonly idTypes = ID_TYPES;

  // Tabs + terminate flow (end date required before removing a login)
  protected readonly tab = signal<'active' | 'history'>('active');
  protected readonly pendingDelete = signal<EmployeeAccount | null>(null);
  protected readonly pendingEndDate = signal(todayStr());

  protected readonly history = this.empStore.history;

  constructor() {
    if (sessionStorage.getItem(SESSION_KEY) === '1') {
      this.step.set('panel');
    }
  }

  private loadAuth(): AdminAuth {
    try {
      const saved = localStorage.getItem(AUTH_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as AdminAuth;
        if (parsed?.password) return parsed;
      }
    } catch {
      // corrupted storage — fall back to file default
    }
    return { password: adminJson.password };
  }

  protected login(): void {
    if (this.password() === this.adminPassword()) {
      sessionStorage.setItem(SESSION_KEY, '1');
      this.step.set('panel');
      this.loginError.set(false);
      this.password.set('');
    } else {
      this.loginError.set(true);
    }
  }

  protected add(): void {
    const realName = this.newRealName().trim();
    const alias = this.newAlias().trim() || realName;
    const password = this.newPassword();
    if (!realName || !password) {
      this.addError.set(true);
      return;
    }
    this.lastAdded.set(
      this.empStore.add({
        realName,
        alias,
        password,
        phone: this.newPhone(),
        email: this.newEmail(),
        address: this.newAddress(),
        idType: this.newIdType(),
        idNumber: this.newIdNumber(),
        pesel: this.newPesel(),
        startDate: this.newStartDate(),
      })
    );
    this.newRealName.set('');
    this.newAlias.set('');
    this.newPassword.set('');
    this.newPhone.set('');
    this.newEmail.set('');
    this.newAddress.set('');
    this.newIdType.set('');
    this.newIdNumber.set('');
    this.newPesel.set('');
    this.newStartDate.set(todayStr());
    this.addError.set(false);
  }

  protected idTypeLabel(type?: string): string {
    return type ? this.lang.t(`admin.idtype.${type}` as I18nKey) : '—';
  }

  /** Start the terminate flow — admin must confirm with an end date */
  protected remove(account: EmployeeAccount): void {
    this.pendingDelete.set(account);
    this.pendingEndDate.set(todayStr());
  }

  protected cancelDelete(): void {
    this.pendingDelete.set(null);
  }

  protected confirmDelete(): void {
    const account = this.pendingDelete();
    const endDate = this.pendingEndDate();
    if (!account || !endDate) return;
    this.empStore.archive(account.id, endDate);
    this.schedStore.removeAngel(account.id);
    if (this.lastAdded()?.id === account.id) this.lastAdded.set(null);
    this.pendingDelete.set(null);
  }

  protected restore(account: EmployeeAccount): void {
    this.empStore.restore(account.id);
  }

  protected openPw(): void {
    this.otp.reset();
    this.pwContact.set(this.loadAuth().phone ?? '');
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
    if (this.pwNew().length < 4 || this.pwNew() !== this.pwConfirm()) {
      this.pwError.set(true);
      return;
    }
    const auth: AdminAuth = { password: this.pwNew(), phone: this.otp.contact() };
    localStorage.setItem(AUTH_KEY, JSON.stringify(auth));
    this.adminPassword.set(auth.password);
    this.pwDone.set(true);
    this.pwError.set(false);
    this.pwNew.set('');
    this.pwConfirm.set('');
  }

  protected logout(): void {
    sessionStorage.removeItem(SESSION_KEY);
    this.step.set('login');
    this.password.set('');
  }
}
