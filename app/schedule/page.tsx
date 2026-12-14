import type { Metadata } from 'next';
import ScheduleBooking from '../components/ScheduleBooking';

export const metadata: Metadata = {
  title: 'Schedule a Consultation',
  description:
    'Book a confidential 30-minute conversation with the Keningford Partners deal team on capital raising, M&A, or strategic advisory.',
};

export default function SchedulePage() {
  return <ScheduleBooking />;
}
