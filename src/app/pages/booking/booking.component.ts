import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { LangService } from '../../core/lang.service';
import { OtpService } from '../../core/otp.service';
import { ScheduleStore } from '../../core/schedule.store';
import { EmployeeStore } from '../../core/employee.store';
import { services, site } from '../../core/site.data';
import {
  CLOSE,
  OPEN,
  STEP_MIN,
  scheduleWindow,
  slotsBetween,
  toHHMM,
  toMin,
  todayStr,
} from '../../core/time.util';
const EXT_MIN_OPTIONS = [0, 30, 60] as const;
const EXT_PRICE_PER_30 = 150; // zł, matches "Przedłużenie o 30 min" addon

@Component({
  selector: 'app-booking',
  imports: [RouterLink],
  templateUrl: './booking.component.html',
  styleUrl: './booking.component.css',
})
export class BookingComponent {
  protected readonly lang = inject(LangService);
  protected readonly otp = inject(OtpService);
  protected readonly store = inject(ScheduleStore);
  protected readonly empStore = inject(EmployeeStore);
  protected readonly services = services;
  protected readonly angels = this.empStore.staff;
  protected readonly site = site;

  protected readonly serviceIdx = signal<number | null>(null);
  protected readonly angelId = signal<string | null>(null);
  protected readonly date = signal<string>('');
  protected readonly time = signal<string | null>(null);
  protected readonly contactInput = signal('');
  protected readonly otpInput = signal('');
  protected readonly extraMin = signal<number>(0);
  protected readonly extOptions = EXT_MIN_OPTIONS;
  protected readonly submitted = signal(false);
  protected bookingRef = '';

  protected readonly minDate = todayStr();
  // Bookings are limited to the schedule horizon: current week + next week
  protected readonly maxDate = scheduleWindow().at(-1)!.str;

  private readonly route = inject(ActivatedRoute);
  private readonly query = toSignal(
    this.route.queryParamMap.pipe(
      map((q) => ({
        angel: q.get('angel'),
        service: q.get('service'),
        date: q.get('date'),
        time: q.get('time'),
      }))
    )
  );

  constructor() {
    const q = this.query();
    const svc = q?.service != null ? Number(q.service) : NaN;
    if (Number.isInteger(svc) && svc >= 0 && svc < services.length) {
      this.serviceIdx.set(svc);
    }
    if (q?.angel && this.angels().some((a) => a.id === q.angel)) {
      this.angelId.set(q.angel);
    }
    if (q?.date && this.isValidDate(q.date)) {
      this.date.set(q.date);
    }
    if (q?.time) {
      this.time.set(q.time);
    }
    this.pruneTime();
  }

  private isValidDate(value: string): boolean {
    return /^\d{4}-\d{2}-\d{2}$/.test(value) && value >= this.minDate && value <= this.maxDate;
  }

  protected selectService(i: number): void {
    this.serviceIdx.set(this.serviceIdx() === i ? null : i);
    this.pruneTime();
  }

  protected selectExtra(min: number): void {
    this.extraMin.set(min);
    this.pruneTime();
  }

  protected extPrice(min: number): number {
    return (min / 30) * EXT_PRICE_PER_30;
  }

  protected selectedDuration(): number {
    const base = this.serviceIdx() !== null ? services[this.serviceIdx()!].duration : 60;
    return base + this.extraMin();
  }

  protected totalPrice(): number | null {
    if (this.serviceIdx() === null) return null;
    return services[this.serviceIdx()!].price + this.extPrice(this.extraMin());
  }

  protected selectAngel(id: string | null): void {
    this.angelId.set(id);
    this.pruneTime();
  }

  protected selectDate(value: string): void {
    if (value) this.date.set(value);
    this.pruneTime();
  }

  protected selectTime(t: string): void {
    this.time.set(this.time() === t ? null : t);
  }

  private pruneTime(): void {
    const t = this.time();
    if (t && !this.slots().includes(t)) this.time.set(null);
  }

  // Available start times. If an angel + date are chosen, restrict to her shift that weekday.
  // The latest start leaves room for the selected duration before closing/shift end.
  protected readonly slots = computed<string[]>(() => {
    const dur = this.selectedDuration();
    const angelId = this.angelId();
    const date = this.date();
    let start = OPEN;
    let end = CLOSE;
    if (angelId && date) {
      const shift = this.store.shiftForDate(date, angelId);
      if (!shift) return [];
      start = shift.start > start ? shift.start : start;
      end = shift.end < end ? shift.end : end;
    } else if (!angelId && date) {
      // "Any angel" — only offer slots if someone actually works that date
      const anyoneWorking = Object.values(this.store.daySchedule(date)).some((s) => s !== null);
      if (!anyoneWorking) return [];
    }
    const latestStartMin = toMin(end) - dur;
    // slotsBetween emits starts t with t + STEP <= endArg → pass latestStart + STEP
    return slotsBetween(start, toHHMM(latestStartMin + STEP_MIN));
  });

  protected sendCode(): void {
    if (this.otp.send(this.contactInput())) {
      this.otpInput.set('');
    }
  }

  protected verifyCode(): void {
    if (this.otp.verify(this.otpInput())) {
      this.otpInput.set('');
    }
  }

  protected resendCode(): void {
    this.otp.resend();
    this.otpInput.set('');
  }

  protected changeContact(): void {
    this.otp.reset();
    this.contactInput.set('');
    this.otpInput.set('');
  }

  protected serviceName(i: number): string {
    const s = services[i];
    return s ? s.name[this.lang.lang()] : '';
  }

  protected serviceDuration(i: number): number {
    return services[i]?.duration ?? 0;
  }

  protected selectedAngel() {
    return this.angels().find((a) => a.id === this.angelId()) ?? null;
  }

  protected get complete(): boolean {
    return (
      this.serviceIdx() !== null &&
      this.date() !== '' &&
      this.time() !== null &&
      this.otp.step() === 'verified'
    );
  }

  /**
   * Mock submit — "sends" the booking confirmation to the verified contact.
   * TODO: replace with a real API call (POST /api/bookings) once the backend
   * and WhatsApp/email provider are connected.
   */
  protected submit(): void {
    if (!this.complete) return;
    this.bookingRef = 'VR-' + Math.random().toString(36).slice(2, 8).toUpperCase();
    this.submitted.set(true);
  }

  protected resetForm(): void {
    this.submitted.set(false);
    this.bookingRef = '';
    this.serviceIdx.set(null);
    this.angelId.set(null);
    this.date.set('');
    this.time.set(null);
    this.extraMin.set(0);
    this.contactInput.set('');
    this.otpInput.set('');
    this.otp.reset();
  }

  protected get confirmUrl(): string {
    const isPl = this.lang.lang() === 'pl';
    const service = this.serviceIdx() !== null ? this.serviceName(this.serviceIdx()!) : '—';
    const angel = this.selectedAngel()?.name ?? (isPl ? 'Dowolna' : 'Any');
    const dur = this.selectedDuration();
    const price = this.totalPrice();
    const durLine = `\n• ${isPl ? 'Czas trwania' : 'Duration'}: ${dur} min`;
    const priceLine = price !== null ? `\n• ${isPl ? 'Cena' : 'Price'}: ${price} zł` : '';
    const contactLine = `\n• ${isPl ? 'Kontakt' : 'Contact'}: ${this.otp.contact()}`;
    const msg = isPl
      ? `Dzień dobry, chcę zarezerwować wizytę:\n• Masaż: ${service}\n• Aniołek: ${angel}\n• Data: ${this.date()}\n• Godzina: ${this.time()}${durLine}${priceLine}${contactLine}`
      : `Hello, I'd like to book an appointment:\n• Massage: ${service}\n• Angel: ${angel}\n• Date: ${this.date()}\n• Time: ${this.time()}${durLine}${priceLine}${contactLine}`;
    return `https://wa.me/${site.phoneRaw}?text=${encodeURIComponent(msg)}`;
  }
}
