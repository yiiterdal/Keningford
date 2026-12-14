import { NextResponse } from 'next/server';
import {
  ANNUAL_REVENUE_OPTIONS,
  CAL_BOOKINGS_API_VERSION,
  TRANSACTION_SIZE_OPTIONS,
  TRANSACTION_TYPE_OPTIONS,
  parseCalLink,
} from '../../../lib/scheduling';

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

type BookBody = {
  start?: string;
  timeZone?: string;
  name?: string;
  email?: string;
  company?: string;
  phone?: string;
  transactionTypes?: string[];
  annualRevenue?: string;
  transactionSize?: string;
  notes?: string;
  principalConfirmed?: boolean;
  honeypot?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as BookBody;

    if (body.honeypot) {
      return NextResponse.json({ ok: true });
    }

    const start = body.start?.trim();
    const timeZone = body.timeZone?.trim() || 'America/New_York';
    const name = body.name?.trim();
    const email = body.email?.trim().toLowerCase();
    const company = body.company?.trim();
    const phone = body.phone?.trim();
    const notes = body.notes?.trim();
    const annualRevenue = body.annualRevenue?.trim();
    const transactionSize = body.transactionSize?.trim();
    const transactionTypes = (body.transactionTypes || []).map((t) => t.trim()).filter(Boolean);

    if (!start) {
      return NextResponse.json({ error: 'Please select a time.' }, { status: 400 });
    }
    if (!name || name.length < 2) {
      return NextResponse.json({ error: 'Full name is required.' }, { status: 400 });
    }
    if (!email || !isValidEmail(email)) {
      return NextResponse.json({ error: 'A valid email address is required.' }, { status: 400 });
    }
    if (!company) {
      return NextResponse.json({ error: 'Company is required.' }, { status: 400 });
    }
    if (!body.principalConfirmed) {
      return NextResponse.json(
        { error: 'Please confirm you are a principal of the company.' },
        { status: 400 },
      );
    }
    if (!transactionTypes.length) {
      return NextResponse.json({ error: 'Select at least one transaction type.' }, { status: 400 });
    }
    if (transactionTypes.some((t) => !TRANSACTION_TYPE_OPTIONS.includes(t as (typeof TRANSACTION_TYPE_OPTIONS)[number]))) {
      return NextResponse.json({ error: 'Invalid transaction type selection.' }, { status: 400 });
    }
    if (!annualRevenue || !ANNUAL_REVENUE_OPTIONS.includes(annualRevenue as (typeof ANNUAL_REVENUE_OPTIONS)[number])) {
      return NextResponse.json({ error: 'Select annual revenue.' }, { status: 400 });
    }
    if (
      !transactionSize ||
      !TRANSACTION_SIZE_OPTIONS.includes(transactionSize as (typeof TRANSACTION_SIZE_OPTIONS)[number])
    ) {
      return NextResponse.json({ error: 'Select transaction size.' }, { status: 400 });
    }

    const { username, eventTypeSlug } = parseCalLink();
    const bookingFieldsResponses: Record<string, unknown> = {
      company,
      transaction_type: transactionTypes,
      annual_revenue: annualRevenue,
      transaction_size: transactionSize,
    };

    const noteParts = [
      phone ? `Phone: ${phone}` : null,
      notes ? `Additional detail: ${notes}` : null,
      'Confirmed principal of the company (founder, executive, board member, or sponsor).',
    ].filter(Boolean);

    if (noteParts.length) {
      bookingFieldsResponses.notes = noteParts.join('\n');
    }
    if (phone) {
      bookingFieldsResponses.attendeePhoneNumber = phone;
      bookingFieldsResponses.smsReminderNumber = phone;
    }

    const payload = {
      eventTypeSlug,
      username,
      start,
      attendee: {
        name,
        email,
        timeZone,
        language: 'en',
      },
      bookingFieldsResponses,
    };

    const res = await fetch('https://api.cal.com/v2/bookings', {
      method: 'POST',
      headers: {
        'cal-api-version': CAL_BOOKINGS_API_VERSION,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const result = await res.json().catch(() => null);
    if (!res.ok) {
      const message =
        result?.error?.message ||
        result?.message ||
        'Unable to complete booking. Please try another time or email us.';
      return NextResponse.json({ error: message }, { status: res.status >= 400 ? res.status : 500 });
    }

    return NextResponse.json({
      ok: true,
      booking: {
        uid: result?.data?.uid || result?.data?.id || null,
        start: result?.data?.start || start,
        status: result?.data?.status || 'accepted',
      },
    });
  } catch (error) {
    console.error('Schedule booking failed:', error);
    return NextResponse.json({ error: 'Unable to complete booking.' }, { status: 500 });
  }
}
