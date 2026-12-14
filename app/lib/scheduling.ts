const DEFAULT_CAL_LINK = 'keningfordpartners/introduction-call-copy';

/** Set NEXT_PUBLIC_SCHEDULING_ENABLED=false to hide the booking embed. Enabled by default. */
export function isSchedulingEnabled(): boolean {
  return process.env.NEXT_PUBLIC_SCHEDULING_ENABLED !== 'false';
}

/** Cal.com link in "username/event-slug" form, override with NEXT_PUBLIC_CAL_LINK in .env.local or Vercel. */
export function getCalLink(): string {
  const configured = process.env.NEXT_PUBLIC_CAL_LINK?.trim();
  return configured || DEFAULT_CAL_LINK;
}

export function parseCalLink(calLink = getCalLink()): { username: string; eventTypeSlug: string } {
  const parts = calLink.split('/').filter(Boolean);
  return {
    username: parts[0] || 'keningfordpartners',
    eventTypeSlug: parts[1] || 'introduction-call-copy',
  };
}

export function getCalBookingUrl(): string {
  return `https://cal.com/${getCalLink()}`;
}

export const SCHEDULE_HREF = '/schedule';

/** Required Cal.com booking field options for introduction-call-copy. */
export const TRANSACTION_TYPE_OPTIONS = [
  'Equity Capital Raise',
  'Debt Financing',
  'Debt Refinancing / Restructuring',
  'Sell-Side M&A',
  'Buy-Side M&A',
  'Exploring Strategic Alternatives',
] as const;

export const ANNUAL_REVENUE_OPTIONS = [
  'Under $1M',
  '$1M - $5M',
  '$5M - $10M',
  '$10M - $25M',
  '$25M - $50M',
  '$50M - $100M',
  '$100M - $500M',
  '$500M+',
  'Not Applicable / Prefer to Discuss',
] as const;

export const TRANSACTION_SIZE_OPTIONS = [
  'Under $5M',
  '$5M - $10M',
  '$10M - $25M',
  '$25M - $50M',
  '$50M - $100M',
  '$100M - $250M',
  '$250M - $500M',
  '$500M+',
  'To Be Determined',
] as const;

/** Bookings create uses 2024-08-13; slots listing uses 2024-09-04. */
export const CAL_BOOKINGS_API_VERSION = '2024-08-13';
export const CAL_SLOTS_API_VERSION = '2024-09-04';
