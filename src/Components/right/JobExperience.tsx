import { Experience } from "../../consts/const.JobExperience"

const JobExperience = () => {
  return (
    <>
      <h1 className="text-2xl text-gray-900 font-serif text-center p-3">Experiencia Laboral</h1>
      <hr className="border border-gray-800" />
      {Experience.map((date) =>(
        <div key={date.NumberReference} className="text-start text-gray-900 font-serif p-3">
            <h1 className="text-gray-900 font-bold">- {date.Name} - <span className="text-gray-900">{date.InitDate} - </span><span className="text-gray-900">{date.EndDate}</span></h1>
            <h1 className="text-gray-900">- {date.Post}</h1>
            <h1 className="text-gray-900 font-sans">- Contacto:  {date.Contact}</h1>
            <h1 className="text-gray-900  gap-2">-<span className="text-gray-900 gap-2 p-1">{date.City}</span>/<span></span> {date.Departament}</h1>
            <div className="p-3"></div>
            <hr className="border border-gray-800" />
        </div>
      ))}
    </>
  )
}

export default JobExperience
