import { Personal } from "../../consts/const.PersonalReferences"

const PersonalReferences = () => {
  return (
    <div className="flex flex-col text-center">
        <h1 className="text-gray-300 font-serif text-2xl">Referencias Personales</h1>
        <hr className="border boder-gray-300 my-2" />
        <div className="p-3"></div>
        {Personal.map((date) =>(
            <div key={date.NumberReference}>
                <h2 className="text-gray-100 p-1">{date.Name}</h2>
                <h2 className="text-gray-100 p-1">{date.Company}</h2>
                <h2 className="text-gray-100 p-1">{date.Post}</h2>
                <h2 className="text-gray-100 p-2">{date.Phone}</h2>
                <hr className="border border-gray-300" />
            </div>
        ))}
    </div>
  )
}

export default PersonalReferences
