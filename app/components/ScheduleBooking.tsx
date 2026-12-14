'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { contactAddressFull, contactEmail } from '../data/contact';
import {
  ANNUAL_REVENUE_OPTIONS,
  TRANSACTION_SIZE_OPTIONS,
  TRANSACTION_TYPE_OPTIONS,
  getCalBookingUrl,
  isSchedulingEnabled,
} from '../lib/scheduling';

const expectations = [
  {
    n: '01',
    title: 'Confidential by default',
    body: 'A private senior conversation - no obligation and no junior handoff.',
  },
  {
    n: '02',
    title: 'Prepared before you join',
    body: 'Share a short brief if you can. We review context so the time stays useful.',
  },
  {
    n: '03',
    title: 'A clear next step',
    body: 'You leave with a view on capital raising, M&A, or strategic options.',
  },
  {
    n: '04',
    title: 'Confirmed instantly',
    body: 'Calendar invite lands in your inbox as soon as the slot is booked.',
  },
];

type SlotsByDate = Record<string, { start: string }[]>;

const DEFAULT_TIME_ZONE = 'America/New_York';

const PRIORITY_TIME_ZONES = [
  'America/New_York',
  'America/Chicago',
  'America/Denver',
  'America/Los_Angeles',
  'America/Toronto',
  'Europe/London',
  'Europe/Dublin',
  'Europe/Istanbul',
  'Europe/Paris',
  'Europe/Berlin',
  'Asia/Dubai',
  'Asia/Singapore',
  'Asia/Hong_Kong',
  'Asia/Tokyo',
  'Australia/Sydney',
] as const;

function formatTimeZoneLabel(timeZone: string): string {
  return timeZone.replace(/_/g, ' ');
}

function getAllTimeZoneOptions(): { value: string; label: string }[] {
  let zones: string[] = [];
  try {
    const supported = (Intl as unknown as { supportedValuesOf?: (key: string) => string[] }).supportedValuesOf;
    if (typeof supported === 'function') {
      zones = supported('timeZone');
    }
  } catch {
    zones = [];
  }

  if (!zones.length) {
    zones = [...PRIORITY_TIME_ZONES];
  }

  const priority = new Set<string>(PRIORITY_TIME_ZONES);
  const priorityOptions = PRIORITY_TIME_ZONES.filter((zone) => zones.includes(zone)).map((zone) => ({
    value: zone,
    label: formatTimeZoneLabel(zone),
  }));
  const rest = zones
    .filter((zone) => !priority.has(zone))
    .sort((a, b) => a.localeCompare(b))
    .map((zone) => ({
      value: zone,
      label: formatTimeZoneLabel(zone),
    }));

  return [...priorityOptions, ...rest];
}

function detectLocalTimeZone(): string | null {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || null;
  } catch {
    return null;
  }
}

function formatDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function parseDateKey(dateKey: string): Date {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

function monthKeyFromDate(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

function shiftMonth(monthKey: string, delta: number): string {
  const [y, m] = monthKey.split('-').map(Number);
  const date = new Date(y, (m || 1) - 1 + delta, 1);
  return monthKeyFromDate(date);
}

function buildMonthCells(monthKey: string): Array<{ key: string; day: number; inMonth: boolean } | null> {
  const [y, m] = monthKey.split('-').map(Number);
  const year = y || new Date().getFullYear();
  const monthIndex = (m || 1) - 1;
  const first = new Date(year, monthIndex, 1);
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  // Sunday-first calendar
  const startOffset = first.getDay();
  const cells: Array<{ key: string; day: number; inMonth: boolean } | null> = [];

  for (let i = 0; i < startOffset; i += 1) {
    cells.push(null);
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push({
      key: `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
      day,
      inMonth: true,
    });
  }
  while (cells.length % 7 !== 0) {
    cells.push(null);
  }
  return cells;
}

const WEEKDAY_HEADERS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

function formatTimeLabel(iso: string, timeZone: string, hour12 = true): string {
  return new Date(iso).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12,
    timeZone,
  }).toLowerCase().replace(' ', '');
}

function formatSelectedDayHeading(dateKey: string): string {
  const date = parseDateKey(dateKey);
  const weekday = date.toLocaleDateString('en-US', { weekday: 'short' });
  const day = date.getDate();
  const suffix =
    day % 10 === 1 && day !== 11
      ? 'st'
      : day % 10 === 2 && day !== 12
        ? 'nd'
        : day % 10 === 3 && day !== 13
          ? 'rd'
          : 'th';
  return `${weekday} ${day}${suffix}`;
}

function formatConfirmTime(iso: string, timeZone: string): string {
  return new Date(iso).toLocaleString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    timeZoneName: 'short',
    timeZone,
  });
}

function getUtcOffsetLabel(timeZone: string, date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    timeZoneName: 'shortOffset',
  }).formatToParts(date);
  const offset = parts.find((part) => part.type === 'timeZoneName')?.value || 'UTC';
  return offset.replace('GMT', 'UTC');
}

const fieldClass =
  'w-full border border-navy/10 bg-[#eef1f5] px-4 py-3.5 text-[15px] text-navy outline-none transition placeholder:text-gray-400 focus:border-navy/30 focus:bg-white';
const chipBase =
  'border px-4 py-2.5 text-left text-[13px] font-medium transition md:text-[14px]';
const chipIdle = 'border-navy/10 bg-[#eef1f5] text-navy hover:border-navy/25';
const chipActive = 'border-navy bg-navy text-white';

export default function ScheduleBooking() {
  const showScheduling = isSchedulingEnabled();
  const [timeZone, setTimeZone] = useState(DEFAULT_TIME_ZONE);
  const [timeZoneOptions, setTimeZoneOptions] = useState(() => getAllTimeZoneOptions());
  const [mounted, setMounted] = useState(false);
  const [nowLabel, setNowLabel] = useState('');
  const [slotsByDate, setSlotsByDate] = useState<SlotsByDate>({});
  const [slotsLoading, setSlotsLoading] = useState(true);
  const [slotsError, setSlotsError] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedStart, setSelectedStart] = useState('');
  const [viewMonth, setViewMonth] = useState(() => monthKeyFromDate(new Date()));
  const [hour12, setHour12] = useState(true);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [transactionTypes, setTransactionTypes] = useState<string[]>([]);
  const [annualRevenue, setAnnualRevenue] = useState('');
  const [transactionSize, setTransactionSize] = useState('');
  const [notes, setNotes] = useState('');
  const [showNotes, setShowNotes] = useState(false);
  const [principalConfirmed, setPrincipalConfirmed] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [confirmedStart, setConfirmedStart] = useState('');

  useEffect(() => {
    setMounted(true);
    const options = getAllTimeZoneOptions();
    const local = detectLocalTimeZone();
    if (local && !options.some((option) => option.value === local)) {
      options.unshift({ value: local, label: formatTimeZoneLabel(local) });
    }
    setTimeZoneOptions(options);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const tick = () => {
      const time = new Date().toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        timeZone,
      });
      setNowLabel(time);
    };
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, [mounted, timeZone]);

  useEffect(() => {
    if (!showScheduling) {
      setSlotsLoading(false);
      return;
    }

    let cancelled = false;
    const load = async () => {
      setSlotsLoading(true);
      setSlotsError('');
      setSelectedStart('');
      const start = formatDateKey(new Date());
      const end = formatDateKey(addDays(new Date(), 28));
      try {
        const res = await fetch(
          `/api/schedule/slots?start=${encodeURIComponent(start)}&end=${encodeURIComponent(end)}&timeZone=${encodeURIComponent(timeZone)}`,
        );
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Unable to load times.');
        if (cancelled) return;
        const slots = (data.slots || {}) as SlotsByDate;
        setSlotsByDate(slots);
        const dates = Object.keys(slots).sort();
        setSelectedDate((prev) => {
          const next = prev && slots[prev] ? prev : dates[0] || '';
          return next;
        });
        const anchor = dates[0];
        if (anchor) {
          setViewMonth((prev) => {
            // Keep current month if it still has availability; otherwise jump to first open month.
            const monthHasSlots = dates.some((date) => date.startsWith(prev));
            return monthHasSlots ? prev : monthKeyFromDate(parseDateKey(anchor));
          });
        }
      } catch (error) {
        if (!cancelled) {
          setSlotsError(error instanceof Error ? error.message : 'Unable to load times.');
        }
      } finally {
        if (!cancelled) setSlotsLoading(false);
      }
    };

    void load();
    return () => {
      cancelled = true;
    };
  }, [showScheduling, timeZone]);

  const availableDates = useMemo(() => Object.keys(slotsByDate).sort(), [slotsByDate]);
  const availableDateSet = useMemo(() => new Set(availableDates), [availableDates]);
  const monthCells = useMemo(() => buildMonthCells(viewMonth), [viewMonth]);
  const viewMonthLabel = useMemo(() => {
    const [y, m] = viewMonth.split('-').map(Number);
    return new Date(y, (m || 1) - 1, 1).toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric',
    });
  }, [viewMonth]);
  const canGoPrevMonth = useMemo(() => {
    if (!availableDates.length) return false;
    return shiftMonth(viewMonth, -1) >= monthKeyFromDate(parseDateKey(availableDates[0]));
  }, [availableDates, viewMonth]);
  const canGoNextMonth = useMemo(() => {
    if (!availableDates.length) return false;
    return shiftMonth(viewMonth, 1) <= monthKeyFromDate(parseDateKey(availableDates[availableDates.length - 1]));
  }, [availableDates, viewMonth]);

  const daySlots = useMemo(() => slotsByDate[selectedDate] || [], [slotsByDate, selectedDate]);

  const selectedZoneLabel =
    timeZoneOptions.find((option) => option.value === timeZone)?.label || timeZone.replace(/_/g, ' ');

  const canSubmit =
    Boolean(selectedStart) &&
    name.trim().length >= 2 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) &&
    company.trim().length > 0 &&
    transactionTypes.length > 0 &&
    Boolean(annualRevenue) &&
    Boolean(transactionSize) &&
    principalConfirmed &&
    !submitting;

  const toggleType = (value: string) => {
    setTransactionTypes((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value],
    );
  };

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!canSubmit) return;
    setSubmitting(true);
    setSubmitError('');
    try {
      const res = await fetch('/api/schedule/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          start: selectedStart,
          timeZone,
          name,
          email,
          company,
          phone,
          transactionTypes,
          annualRevenue,
          transactionSize,
          notes,
          principalConfirmed,
          honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Unable to complete booking.');
      setConfirmedStart(data.booking?.start || selectedStart);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Unable to complete booking.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#f7f8fa] lg:flex-row">
      <aside className="relative flex w-full flex-col justify-between bg-[#212932] px-8 py-8 text-white md:px-10 md:py-10 lg:sticky lg:top-0 lg:h-screen lg:w-[34%] lg:max-w-[420px] lg:shrink-0 lg:overflow-y-auto lg:px-12 lg:py-12">
        <div>
          <div className="flex items-center justify-between gap-4">
            <Link href="/" className="font-serif text-xl font-semibold tracking-tight text-white md:text-[1.35rem]">
              Keningford Partners
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-[12px] font-medium text-white/55 transition hover:text-white"
            >
              <span aria-hidden>←</span>
              Back
            </Link>
          </div>

          <p className="mt-12 mb-5 inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e8d5a8]">
            <span className="h-1.5 w-1.5 shrink-0 bg-[#e8d5a8]" aria-hidden />
            Introduction call
          </p>
          <h1 className="max-w-[16ch] font-serif text-[2.2rem] font-medium leading-[1.1] tracking-[-0.02em] text-white md:text-[2.6rem] lg:text-[2.85rem]">
            Begin with a confidential conversation.
          </h1>
          <p className="mt-5 max-w-[34ch] text-[15px] leading-[1.55] text-white/65 md:text-base">
            Thirty minutes with our deal team on capital raising, M&A, or strategic advisory.
          </p>

          <div className="mt-12 md:mt-14">
            <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e8d5a8]">
              What to expect
            </p>
            <ol>
              {expectations.map((item, i) => (
                <li
                  key={item.n}
                  className={`grid grid-cols-[2.5rem_1fr] gap-3 py-5 ${
                    i < expectations.length - 1 ? 'border-b border-white/10' : ''
                  }`}
                >
                  <span className="pt-0.5 font-serif text-sm text-[#e8d5a8]">{item.n}</span>
                  <div>
                    <p className="text-[15px] font-medium leading-snug text-white">{item.title}</p>
                    <p className="mt-1.5 text-[13px] leading-[1.5] text-white/55">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-12 hidden lg:block">
          <p className="text-[12px] leading-relaxed text-white/40">{contactAddressFull}</p>
          <div className="mt-4 flex flex-wrap gap-4 text-[12px]">
            <Link href="/verify" className="text-white/65 underline-offset-2 hover:text-white hover:underline">
              Credentials
            </Link>
            <a href={`mailto:${contactEmail}`} className="text-white/65 underline-offset-2 hover:text-white hover:underline">
              {contactEmail}
            </a>
          </div>
        </div>
      </aside>

      <section className="relative flex min-h-0 flex-1 flex-col bg-white">
        <div className="flex items-center justify-end border-b border-navy/[0.06] px-5 py-4 md:px-8 lg:px-10">
          <Link href="/" className="text-[12px] font-medium tracking-wide text-navy/40 transition hover:text-navy">
            keningfordpartners.com
          </Link>
        </div>

        <div className="flex-1 px-5 py-8 md:px-10 md:py-10 lg:px-12 lg:py-12 xl:px-16">
          <div className="mx-auto w-full max-w-[860px]">
            {!showScheduling ? (
              <div className="border border-navy/10 bg-[#eef1f5] px-6 py-12 text-center">
                <p className="mb-4 text-[15px] leading-relaxed text-gray-600">
                  Online scheduling is being updated. Please reach out by email and we will arrange a time promptly.
                </p>
                <a href={`mailto:${contactEmail}`} className="font-medium text-navy hover:underline">
                  {contactEmail}
                </a>
              </div>
            ) : confirmedStart ? (
              <div className="border border-navy/10 bg-[#eef1f5] px-6 py-10 md:px-8">
                <p className="mb-3 inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#BF9B5F]">
                  <span className="h-1.5 w-1.5 shrink-0 bg-[#BF9B5F]" aria-hidden />
                  Confirmed
                </p>
                <h2 className="font-serif text-[1.75rem] font-medium leading-tight text-navy md:text-[2rem]">
                  Your consultation is booked.
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-gray-600">
                  {formatConfirmTime(confirmedStart, timeZone)}
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-gray-600">
                  A calendar invite is on its way to {email || 'your inbox'}.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/"
                    className="inline-flex items-center bg-navy px-6 py-3.5 text-sm font-medium text-white transition hover:bg-navy-dark"
                  >
                    Back to home →
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center border border-navy/15 px-6 py-3.5 text-sm font-medium text-navy transition hover:border-navy/30"
                  >
                    Contact page
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-14">
                <section>
                  <h2 className="font-sans text-[1.35rem] font-medium tracking-[-0.02em] text-navy md:text-[1.5rem]">
                    Choose a time
                  </h2>
                  <label className="mt-3 inline-flex max-w-full items-center">
                    <span className="sr-only">Time zone</span>
                    <select
                      value={timeZone}
                      onChange={(e) => setTimeZone(e.target.value)}
                      className="max-w-full appearance-none border border-navy/10 bg-[#eef1f5] py-2.5 pl-3 pr-9 text-[13px] text-navy outline-none transition hover:border-navy/25 focus:border-navy/30 focus:bg-white"
                      style={{
                        backgroundImage:
                          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23001f4d' d='M3 4.5L6 8l3-3.5'/%3E%3C/svg%3E\")",
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 0.75rem center',
                      }}
                    >
                      {timeZoneOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {mounted
                            ? `${option.label} ${getUtcOffsetLabel(option.value)}${
                                option.value === timeZone && nowLabel ? ` · ${nowLabel} now` : ''
                              }`
                            : option.label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <p className="mt-2 text-[12px] text-gray-500" suppressHydrationWarning>
                    {selectedZoneLabel}
                    {mounted ? ` ${getUtcOffsetLabel(timeZone)}` : ''}
                    {mounted && nowLabel ? ` · ${nowLabel} now` : ''}
                  </p>

                  {slotsLoading ? (
                    <p className="mt-6 text-[14px] text-gray-500">Loading available times…</p>
                  ) : slotsError ? (
                    <div className="mt-6 border border-navy/10 bg-[#eef1f5] px-5 py-6">
                      <p className="text-[14px] text-gray-600">{slotsError}</p>
                      <a
                        href={getCalBookingUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-block text-[13px] font-medium text-navy hover:underline"
                      >
                        Open calendar directly →
                      </a>
                    </div>
                  ) : availableDates.length === 0 ? (
                    <p className="mt-6 text-[14px] text-gray-600">
                      No open slots in the next few weeks.{' '}
                      <a href={`mailto:${contactEmail}`} className="font-medium text-navy hover:underline">
                        Email us
                      </a>{' '}
                      and we will arrange a time.
                    </p>
                  ) : (
                    <div className="mt-6 overflow-hidden border border-navy/10 bg-[#eef1f5]">
                      <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr]">
                        <div className="border-b border-navy/10 bg-white p-5 md:p-6 lg:border-b-0 lg:border-r lg:border-navy/10">
                          <div className="mb-5 flex items-center justify-between gap-3">
                            <p className="text-[16px] font-semibold tracking-[-0.01em] text-navy">
                              {viewMonthLabel}
                            </p>
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => canGoPrevMonth && setViewMonth((prev) => shiftMonth(prev, -1))}
                                disabled={!canGoPrevMonth}
                                className="flex h-9 w-9 items-center justify-center text-navy/60 transition enabled:hover:bg-[#eef1f5] disabled:cursor-not-allowed disabled:text-navy/20"
                                aria-label="Previous month"
                              >
                                ‹
                              </button>
                              <button
                                type="button"
                                onClick={() => canGoNextMonth && setViewMonth((prev) => shiftMonth(prev, 1))}
                                disabled={!canGoNextMonth}
                                className="flex h-9 w-9 items-center justify-center text-navy/60 transition enabled:hover:bg-[#eef1f5] disabled:cursor-not-allowed disabled:text-navy/20"
                                aria-label="Next month"
                              >
                                ›
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-7 gap-1.5">
                            {WEEKDAY_HEADERS.map((day) => (
                              <div
                                key={day}
                                className="py-2.5 text-center text-[10px] font-semibold tracking-[0.08em] text-gray-500"
                              >
                                {day}
                              </div>
                            ))}
                            {monthCells.map((cell, index) => {
                              if (!cell) {
                                return <div key={`empty-${index}`} className="h-12" />;
                              }
                              const available = availableDateSet.has(cell.key);
                              const active = selectedDate === cell.key;
                              return (
                                <button
                                  key={cell.key}
                                  type="button"
                                  disabled={!available}
                                  onClick={() => {
                                    setSelectedDate(cell.key);
                                    setSelectedStart('');
                                  }}
                                  className={`h-12 text-[14px] font-medium transition ${
                                    active
                                      ? 'bg-navy text-white'
                                      : available
                                        ? 'bg-[#eef1f5] text-navy hover:bg-navy/10'
                                        : 'cursor-not-allowed text-navy/25'
                                  }`}
                                >
                                  {cell.day}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="flex flex-col bg-[#eef1f5] p-5 md:p-6">
                          <div className="mb-4 flex shrink-0 items-center justify-between gap-3">
                            <p className="text-[15px] font-semibold text-navy">
                              {selectedDate ? formatSelectedDayHeading(selectedDate) : 'Select a day'}
                            </p>
                            <div className="inline-flex bg-white p-0.5 text-[11px] font-semibold">
                              <button
                                type="button"
                                onClick={() => setHour12(true)}
                                className={`px-2.5 py-1 transition ${
                                  hour12 ? 'bg-navy text-white' : 'text-navy/45'
                                }`}
                              >
                                12h
                              </button>
                              <button
                                type="button"
                                onClick={() => setHour12(false)}
                                className={`px-2.5 py-1 transition ${
                                  !hour12 ? 'bg-navy text-white' : 'text-navy/45'
                                }`}
                              >
                                24h
                              </button>
                            </div>
                          </div>

                          <div className="max-h-[280px] space-y-2 overflow-y-auto overscroll-contain pr-1 md:max-h-[340px]">
                            {daySlots.length === 0 ? (
                              <p className="text-[13px] text-gray-500">No times on this date.</p>
                            ) : (
                              daySlots.map((slot) => {
                                const active = selectedStart === slot.start;
                                return (
                                  <button
                                    key={slot.start}
                                    type="button"
                                    onClick={() => setSelectedStart(slot.start)}
                                    className={`flex w-full items-center gap-3 border px-4 py-3 text-left text-[14px] font-medium transition ${
                                      active
                                        ? 'border-navy bg-navy text-white'
                                        : 'border-navy/10 bg-white text-navy hover:border-navy/30'
                                    }`}
                                  >
                                    <span
                                      className={`h-2 w-2 shrink-0 ${
                                        active ? 'bg-[#e8d5a8]' : 'bg-[#BF9B5F]'
                                      }`}
                                      aria-hidden
                                    />
                                    {formatTimeLabel(slot.start, timeZone, hour12)}
                                  </button>
                                );
                              })
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </section>

                <section>
                  <h2 className="mb-5 font-sans text-[1.35rem] font-medium tracking-[-0.02em] text-navy md:text-[1.5rem]">
                    Your details
                  </h2>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-[12px] font-medium text-gray-500">Full name</span>
                      <input
                        className={fieldClass}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="First and last name"
                        autoComplete="name"
                        required
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-[12px] font-medium text-gray-500">Email address</span>
                      <input
                        className={fieldClass}
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        autoComplete="email"
                        required
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-[12px] font-medium text-gray-500">Company</span>
                      <input
                        className={fieldClass}
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Company name"
                        autoComplete="organization"
                        required
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-[12px] font-medium text-gray-500">Phone</span>
                      <input
                        className={fieldClass}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+1 555 000 0000"
                        autoComplete="tel"
                      />
                    </label>
                  </div>
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    className="hidden"
                    aria-hidden
                  />
                </section>

                <section>
                  <h2 className="font-sans text-[1.35rem] font-medium tracking-[-0.02em] text-navy md:text-[1.5rem]">
                    Your mandate
                  </h2>

                  <div className="mt-7">
                    <p className="mb-1 text-[13px] font-medium text-navy">
                      Transaction size <span className="text-navy/40">*</span>
                    </p>
                    <p className="mb-3 text-[12px] text-gray-500">Indicative size helps us prepare.</p>
                    <div className="flex flex-wrap gap-2">
                      {TRANSACTION_SIZE_OPTIONS.map((option) => {
                        const active = transactionSize === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setTransactionSize(option)}
                            className={`${chipBase} ${active ? chipActive : chipIdle}`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-8">
                    <p className="mb-1 text-[13px] font-medium text-navy">
                      Transaction type <span className="text-navy/40">*</span>
                    </p>
                    <p className="mb-3 text-[12px] text-gray-500">Select all that apply.</p>
                    <div className="flex flex-wrap gap-2">
                      {TRANSACTION_TYPE_OPTIONS.map((option) => {
                        const active = transactionTypes.includes(option);
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => toggleType(option)}
                            className={`${chipBase} ${active ? chipActive : chipIdle}`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-8">
                    <p className="mb-1 text-[13px] font-medium text-navy">
                      Annual revenue <span className="text-navy/40">*</span>
                    </p>
                    <p className="mb-3 text-[12px] text-gray-500">Approximate current revenue or ARR.</p>
                    <div className="flex flex-wrap gap-2">
                      {ANNUAL_REVENUE_OPTIONS.map((option) => {
                        const active = annualRevenue === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setAnnualRevenue(option)}
                            className={`${chipBase} ${active ? chipActive : chipIdle}`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-6">
                    {!showNotes ? (
                      <button
                        type="button"
                        onClick={() => setShowNotes(true)}
                        className="text-[13px] font-medium text-navy underline underline-offset-2"
                      >
                        Add more detail (optional)
                      </button>
                    ) : (
                      <label className="block">
                        <span className="mb-1.5 block text-[12px] font-medium text-gray-500">Additional detail</span>
                        <textarea
                          className={`${fieldClass} min-h-[110px] resize-y`}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Timing, process stage, or anything useful for the call"
                        />
                      </label>
                    )}
                  </div>

                  <label className="mt-8 flex cursor-pointer items-start gap-3">
                    <input
                      type="checkbox"
                      checked={principalConfirmed}
                      onChange={(e) => setPrincipalConfirmed(e.target.checked)}
                      className="mt-1 h-4 w-4 shrink-0 accent-navy"
                    />
                    <span className="text-[13px] leading-relaxed text-gray-600">
                      I confirm I am a founder, executive, board member, or sponsor of the company. If you are a broker,
                      dealer, or intermediary, do not book a call - we work with principals only.
                    </span>
                  </label>

                  {submitError ? (
                    <p className="mt-5 text-[14px] text-red-700" role="alert">
                      {submitError}
                    </p>
                  ) : null}

                  <button
                    type="submit"
                    disabled={!canSubmit}
                    className="mt-8 w-full bg-navy px-6 py-4 text-[14px] font-medium text-white transition enabled:hover:bg-navy-dark disabled:cursor-not-allowed disabled:bg-navy/25"
                  >
                    {submitting
                      ? 'Booking…'
                      : selectedStart
                        ? 'Confirm consultation'
                        : 'Select a time to continue'}
                  </button>
                  <p className="mt-3 text-center text-[12px] leading-relaxed text-gray-500">
                    No obligation. Your calendar invite arrives by email straight away.
                  </p>
                </section>
              </form>
            )}

            <div className="mt-12 border-t border-navy/[0.06] pt-6 lg:hidden">
              <Link href="/verify" className="text-[12px] text-gray-500 underline-offset-2 hover:underline">
                Credentials
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
