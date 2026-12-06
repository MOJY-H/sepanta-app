'use client'
import { Card_badge } from "./Card_badge";
import { Card_text } from "./Card_text";

const Tours_card = () => {
  return (
    <>
      <div className="flex p-8 flex-col justify-between bg-[url('/pic/bg/cards/jamshid.jpg')] bg-cover bg-center h-full rounded-2xl">
        <section className="place-self-start">
          <Card_badge />
        </section>
        <section>
          <Card_text />
        </section>
      </div>
    </>
  )
}

export default Tours_card ;