import type { Metadata } from 'next';
import ScheduleBooking from '../components/ScheduleBooking';
import { pageMetadata } from '../lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Schedule a Consultation',
  description:
    'Book a confidential 30-minute conversation with the Keningford Partners deal team on capital raising, M&A, or strategic advisory.',
  path: '/schedule',
});

export default function SchedulePage() {
  return <ScheduleBooking />;
}
