


const page = () => {
  return (
    <>
      <div className="flex flex-col gap-15">
        <section className="w-full">
          <div className="w-[35%] max-lg:w-[55%] max-sm:w-[100%] max-sm:place-content-evenly flex place-content-between ">
            <h2 className="border-3 border-[#FACD75] text-[24px] rounded-full px-8 py-1"> تور داخلی </h2>
            <h2 className="border-3 border-transparent text-[24px]"> تور خارجی </h2>
          </div>
        </section>

        <section className="flex flex-col gap-9">
          <h3> مشخصات تور </h3>
          <div className="grid grid-cols-2 gap-x-10 gap-y-10">
            <section className="flex flex-col gap-6">
              <label htmlFor="name"> نام تور   </label>
              <input type="text" className=" border-3  border-[#FACD75] rounded-[20px] h-16" name="name" id="name" />
            </section>

            <section className="flex flex-col gap-6">
              <label htmlFor="price"> قیمت(تومان) </label>
              <input type="number" className=" border-3 border-[#FACD75] rounded-[20px] h-16" name="price" id="price" />
            </section>

            <section className="flex flex-col gap-6">
              <label htmlFor="destination"> مقصد </label>
              <select className=" border-3 border-[#FACD75] rounded-[20px] h-16" name="destination" id="destination">
                <option value="کیش"> کیش </option>
                <option value="کیش"> کیش </option>
                <option value="کیش"> کیش </option>
                <option value="کیش"> کیش </option>
              </select>
            </section>

            <section className="flex flex-col gap-6">
              <label htmlFor="date"> انتخاب تاریخ تور </label>  
              <input type="date" className=" border-3 border-[#FACD75] rounded-[20px] h-16" name="date" id="date" />
            </section>
          </div>
        </section>

            <section className="flex flex-col gap-6">
          <label htmlFor="description"> توضیحات کوتاه </label>
          <textarea className="w-full h-30 border-3 border-[#FACD75] rounded-[20px]" name="description" id="description" rows={30} ></textarea>
        </section>

      </div>
    </>
  )
}

export default page 