import Stepper from "@/src/app/(main-app)/(transfer)/(tour-steps)/components/Stepper"



const layout = ({children} : {children:React.ReactNode}) => {
  return (
    <>
        <div className="bg-[url('/pic/bg/mainBg.jpg')] bg-cover bg-no-repeat text-(--secondary) ">
            <Stepper />
            {children}
        </div>
    </>
  )
}

export default layout