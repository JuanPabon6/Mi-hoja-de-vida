import { Job } from "../../consts/const.JobReferences"
const JobReferences = () => {
  return (
    <>
      <div className="flex flex-col text-center">
        <h1 className="text-2xl p-2 text-gray-300 font-serif">Referencias Laborales</h1>
        <hr className="border border-gray-300" />
        <div className="p-3"></div>
        <h2 className="p-1 text-gray-100">{Job.Name}</h2>
        <h2 className="p-1 text-gray-100">{Job.Phone}</h2>
      </div>
    </>
  )
}

export default JobReferences
