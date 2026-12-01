import Image from 'next/image';
import type { CareerPartner } from '../data/careers';
import { IMAGE_QUALITY } from '../lib/image-utils';

interface TeamGridProps {
  members: CareerPartner[];
}

const cardClassName =
  'flex h-full min-h-[26rem] w-full flex-col items-center bg-white px-6 py-8';

function TeamCard({ member }: { member: CareerPartner }) {
  return (
    <article className={cardClassName}>
      {member.imageUrl ? (
        <div className="relative mx-auto mb-5 h-20 w-20 shrink-0 overflow-hidden rounded-full bg-gray-200">
          <Image
            src={member.imageUrl}
            alt={member.name}
            fill
            sizes="80px"
            quality={IMAGE_QUALITY}
            className={`object-cover grayscale ${member.imageObjectPosition ?? 'object-center'}`}
          />
        </div>
      ) : (
        <div
          className="mx-auto mb-5 flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[#1E293B] text-xl font-semibold text-white"
          aria-hidden
        >
          {member.name.charAt(0)}
        </div>
      )}
      <h3 className="w-full text-center font-sans text-lg font-medium leading-snug tracking-[-0.01em] text-navy">{member.name}</h3>
      <p className="mb-5 mt-1.5 min-h-[2.5rem] w-full text-center text-xs font-medium uppercase tracking-wide leading-snug text-gray-500">
        {member.title}
      </p>
      <p className="w-full text-center text-sm leading-relaxed text-pretty text-gray-600">{member.bio}</p>
    </article>
  );
}

function chunkMembers<T>(items: T[], size: number): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    rows.push(items.slice(i, i + size));
  }
  return rows;
}

export default function TeamGrid({ members }: TeamGridProps) {
  const perRow = members.length % 4 === 0 ? 4 : members.length % 3 === 0 ? 3 : 4;
  const rows = chunkMembers(members, perRow);
  const rowClassName =
    perRow === 4
      ? 'grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2 xl:grid-cols-4'
      : 'mx-auto grid w-full grid-cols-1 items-stretch gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:w-[calc(75%-0.1875rem)]';

  return (
    <div className="space-y-3">
      {rows.map((row, index) => (
        <div key={index} className={rowClassName}>
          {row.map((member) => (
            <TeamCard key={member.name} member={member} />
          ))}
        </div>
      ))}
    </div>
  );
}
