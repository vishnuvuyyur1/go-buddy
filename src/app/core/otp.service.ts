import { Injectable, signal } from '@angular/core';

export type OtpStep = 'idle' | 'sent' | 'verified';

const OTP_TTL_MS = 5 * 60 * 1000; // 5 minutes

interface OtpState {
  contact: string;
  code: string;
  expiresAt: number;
}

/**
 * Client-side OTP flow (MOCK).
 *
 * Generates and verifies a 6-digit code in memory — no real message is sent.
 * `devCode` exposes the code so the demo works end-to-end.
 *
 * TODO: replace with a real backend (e.g. POST /api/otp/send + /api/otp/verify
 * via WhatsApp Business API / Twilio) before production use.
 */
@Injectable({ providedIn: 'root' })
export class OtpService {
  readonly step = signal<OtpStep>('idle');
  readonly contact = signal('');
  readonly devCode = signal('');
  readonly error = signal(false);

  private state: OtpState | null = null;

  isValidContact(contact: string): boolean {
    const c = contact.trim();
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c) || /^\+?\d[\d\s-]{7,}$/.test(c);
  }

  send(contactRaw: string): boolean {
    const contact = contactRaw.trim();
    if (!this.isValidContact(contact)) {
      this.error.set(true);
      return false;
    }
    const code = this.generateCode();
    this.state = { contact, code, expiresAt: Date.now() + OTP_TTL_MS };
    this.contact.set(contact);
    this.devCode.set(code);
    this.step.set('sent');
    this.error.set(false);
    return true;
  }

  verify(code: string): boolean {
    if (!this.state || Date.now() > this.state.expiresAt) {
      this.error.set(true);
      return false;
    }
    if (this.state.code !== code.trim()) {
      this.error.set(true);
      return false;
    }
    this.step.set('verified');
    this.error.set(false);
    return true;
  }

  resend(): boolean {
    if (!this.state) return false;
    const code = this.generateCode();
    this.state = { ...this.state, code, expiresAt: Date.now() + OTP_TTL_MS };
    this.devCode.set(code);
    this.error.set(false);
    return true;
  }

  reset(): void {
    this.state = null;
    this.step.set('idle');
    this.contact.set('');
    this.devCode.set('');
    this.error.set(false);
  }

  private generateCode(): string {
    return String(Math.floor(100000 + Math.random() * 900000));
  }
}
