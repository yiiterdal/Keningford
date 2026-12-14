import { NextResponse } from 'next/server';
import { CAL_SLOTS_API_VERSION, parseCalLink } from '../../../lib/scheduling';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const start = searchParams.get('start')?.trim();
  const end = searchParams.get('end')?.trim();
  const timeZone = searchParams.get('timeZone')?.trim() || 'America/New_York';

  if (!start || !end) {
    return NextResponse.json({ error: 'start and end are required.' }, { status: 400 });
  }

  const { username, eventTypeSlug } = parseCalLink();
  const url = new URL('https://api.cal.com/v2/slots');
  url.searchParams.set('username', username);
  url.searchParams.set('eventTypeSlug', eventTypeSlug);
  url.searchParams.set('start', start);
  url.searchParams.set('end', end);
  url.searchParams.set('timeZone', timeZone);

  try {
    const res = await fetch(url.toString(), {
      headers: {
        'cal-api-version': CAL_SLOTS_API_VERSION,
        Accept: 'application/json',
      },
      next: { revalidate: 60 },
    });

    const payload = await res.json().catch(() => null);
    if (!res.ok) {
      return NextResponse.json(
        { error: payload?.error?.message || 'Unable to load available times.' },
        { status: res.status },
      );
    }

    return NextResponse.json({ slots: payload?.data ?? {} });
  } catch (error) {
    console.error('Schedule slots fetch failed:', error);
    return NextResponse.json({ error: 'Unable to load available times.' }, { status: 500 });
  }
}
