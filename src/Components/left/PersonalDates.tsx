import { ArrowRightIcon } from "lucide-react"
import { Dates } from "../../consts/const.PersonalDates.Interface"

const PersonalDates = () => {
  return (
    <>
      <div className="flex flex-col text-center">
        <h1 className="text-2xl text-gray-300 text-center font-serif">Datos Personales</h1>
        <hr className="border border-gray-200 my-1" />
        <div className="flex gap-4 p-5 flex-col">
            <h3 className="font-bold font-serif"><span className="flex text-center gap-12 p-1 text-gray-300"><ArrowRightIcon className="text-gray-300"/>Correo</span></h3>
            <p className="text-gray-100">{Dates.Email}</p>
        </div>
        <hr className="border border-gray-200" />
        <div className="flex p-5 gap-4 flex-col">
            <h3 className="font-bold font-serif"><span className="flex text-center gap-12 p-1 text-gray-300"><ArrowRightIcon className="text-gray-300"/>Telefono</span></h3>
                <p className="text-gray-100">{Dates.Phone}</p>
        </div>
        <hr className="border border-gray-200" />
        <div className="flex p-5 gap-4 flex-col">
            <h3 className="font-bold font-serif"><span className="flex text-center gap-12 p-1 text-gray-300"><ArrowRightIcon className="text-gray-300"/>Direccion</span></h3>
                <p className="text-gray-100">{Dates.Address}</p>
        </div>
        <hr className="border border-gray-200" />
        <div className="flex p-5 gap-4 flex-col">
            <h3 className="font-bold font-serif"><span className="flex text-center gap-12 p-1 text-gray-300"><ArrowRightIcon className="text-gray-300>"/>Documento</span></h3>
            <p className="text-gray-100"><span className="p-2 font-bold text-gray-200">{Dates.TypeDocument}:</span>{Dates.Document}</p>
        </div>
        
      </div>
    </>
  )
}
export default PersonalDates
