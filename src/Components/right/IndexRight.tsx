import JobExperience from "../right/JobExperience"
import Education from "../right/Education"
import Name from "../right/Name"
import Skills from "../right/Skills"

const IndexRight = () => {
  return (
    <>
        <div className="p-5">
            <Name/>
        </div>
        <div className="p-5">
            <JobExperience/>
        </div>
        <div className="p-5">
            <Education/>
        </div>
        <div className="p-5">
            <Skills/>
        </div>
    </>
  )
}

export default IndexRight
