import Image from "next/image";
import { MountainSnow, QrCode } from "lucide-react";
import { getTicket } from "../api/stepper-data";

export default async function TicketExportPage() {
  const ticket = await getTicket();
  const { cover, qr, logo } = ticket.images;

  return (
    <article className="relative grid overflow-hidden rounded-3xl border border-[#f7c464] bg-[#251f10] lg:grid-cols-[17rem_1fr_24rem]">
      {/* بریدگی لبه بلیط */}
      <span aria-hidden className="absolute -right-10 top-[40%] hidden size-20 rounded-full border border-[#f7c464] bg-black lg:block" />

      <aside className="flex flex-col items-center justify-between gap-10 border-dashed border-[#f7c464]/60 px-6 py-16 text-center max-lg:border-b lg:border-l">
        {qr ? <Image src={qr} alt="QR" width={152} height={152} /> : <QrCode aria-hidden className="size-40 text-[#f7c464]" />}
        <p className="text-sm">{ticket.wish}</p>
        <div className="grid justify-items-center gap-2">
          {logo ? <Image src={logo} alt="" width={64} height={64} /> : <MountainSnow aria-hidden className="size-16" />}
          <p className="text-xl font-bold text-[#f7c464]">{ticket.brand}</p>
        </div>
      </aside>

      <div className="px-6 py-12">
        <h1 className="flex items-center gap-6 text-xl font-bold before:h-0.5 before:w-20 before:bg-[#f7c464] max-sm:before:hidden">
          {ticket.heading}
        </h1>
        <div className="mt-10 grid gap-4 text-xl text-[#f7c464]">
          <p>{ticket.tourName}</p>
          <p>{ticket.tagline}</p>
        </div>

        {[ticket.summary, ticket.details].map((groups, i) => (
          <dl key={i} className={`grid grid-cols-3 gap-4 text-sm ${i === 0 ? "mt-20 border-b-2 border-white/40 pb-6" : "mt-10"}`}>
            {groups.map((group) => (
              <div key={group.label} className="text-start last:text-end">
                <dt className="mb-5">{group.label}</dt>
                {group.values.map((value) => (
                  <dd key={value} className="leading-7">{value}</dd>
                ))}
              </div>
            ))}
          </dl>
        ))}
      </div>

      {/* عکس مقصد: مسیرش را در stepper-data بگذارید */}
      <div className="relative min-h-72 bg-white/5">
        {cover && <Image src={cover} alt={ticket.tourName} fill sizes="(min-width: 1024px) 24rem, 100vw" className="object-cover" />}
      </div>
    </article>
  );
}
