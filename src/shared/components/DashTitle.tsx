import Image from "next/image"
import TitleDash from '../../../public/pic/icons/TitleDash.svg'

export const DashTitle = () => {
  return (
    <>
      <div className="flex gap-5 px-10">
        <Image  
            className="-mb-4 z-1"
            src={TitleDash}
            alt="dashTitle"
            width={90}
            height={0}
        />
        <h2 className="text-[24px] z-1"> تور های داخلی و خارجی </h2>
      </div>
    </>
  )
}

