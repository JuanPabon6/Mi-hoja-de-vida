import { EducatioInfo } from "../../consts/const.EducationInfo"

const Education = () => {
  return (
    <>
      <h1 className="text-2xl text-gray-900 font-serif text-center p-3"> Educacion</h1>
      <hr className="border border-gray-800" />
      {EducatioInfo.map((date) =>(
        <div key={date.Number} className="text-gray-900 font-serif p-3">
            <h1 className="font-bold"><span>- </span>{date.Qualification}</h1>
            {date.Speciality && (
                <h1><span>- Con especialidad en:  </span>{date.Speciality}</h1>
            )}
            <h1 ><span className="p-1">{date.InitDate}</span><span className="p-2">-</span>{date.EndDate}</h1>
            <h1><span>- </span>{date.Institution}</h1>
            <h1><span>- </span>{date.City} / <span>{date.Departament}</span></h1>
            <div className="p-3"></div>
            <hr className="border border-gray-800" />

        </div>
      ))}
    </>
  )
}

export default Education
