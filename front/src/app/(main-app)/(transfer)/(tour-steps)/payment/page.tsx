import Link from "next/link";
import { getPayment } from "../api/stepper-data";

const formatPrice = (amount: number) => amount.toLocaleString("fa-IR").replaceAll("٬", ".");

const card = "overflow-hidden rounded-2xl border border-white/20 bg-neutral-800/60 backdrop-blur-xl";
const cardTitle = "bg-[#f7c464] px-6 py-6 font-bold text-black";
const dotted = "border-b-2 border-dotted border-[#f7c464]/70";

export default async function PaymentPage() {
  const { details, passengers, order } = await getPayment();

  return (
    <div className="grid gap-8">
      <section className={card}>
        <h1 className={cardTitle}>{details.title}</h1>
        <div className="overflow-x-auto px-6 pb-8">
          <table className="w-full min-w-2xl text-sm">
            <thead>
              <tr className={dotted}>
                {details.columns.map((column) => (
                  <th key={column} className="py-10 text-center font-medium first:text-start last:text-end">{column}</th>
                ))}
              </tr>
            </thead>
            <tbody className="text-center">
              {details.rows.map((row) => (
                <tr key={row.id}>
                  <td className="pt-8 text-start">{row.stage}</td>
                  <td className="pt-8">{formatPrice(row.amount)}</td>
                  <td className="pt-8">{row.status}</td>
                  <td className="pt-8">{row.deadline}</td>
                  <td className="pt-8 text-end">
                    {/* TODO: به درگاه پرداخت وصل شود */}
                    <Link href={details.payHref} className="inline-grid h-12 w-40 place-items-center rounded-full bg-[#f7c464] font-bold text-black">
                      {details.payLabel}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="grid items-start gap-6 lg:grid-cols-[23rem_1fr]">
        <section className={card}>
          <h2 className={cardTitle}>{passengers.title}</h2>
          {passengers.list.map((passenger) => (
            <dl key={passenger.id} className="px-6 text-sm not-last:border-b-4 not-last:border-white/20">
              {passenger.items.map((item) => (
                <div key={item.label} className={`${dotted} flex justify-between gap-4 py-7 last:border-0`}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          ))}
        </section>

        <section className={`${card} p-6`}>
          <h2 className={`${dotted} pb-4 text-lg font-bold`}>{order.title}</h2>
          <dl className="grid gap-4 pt-5 text-sm">
            {order.items.map((item) => (
              <div key={item.label} className="flex justify-between gap-4">
                <dt className="font-bold">{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
            {order.totals.map((total) => (
              <div key={total.label} className="flex items-center justify-between gap-4 pt-2">
                <dt className="font-bold">{total.label}</dt>
                <dd>
                  <span className="text-xl font-bold">{formatPrice(total.amount)}</span> {order.currency}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  );
}
