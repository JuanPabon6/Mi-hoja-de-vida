import JobReferences from "./JobReferences"
import PersonalDates from "./PersonalDates"
import PersonalReferences from "./PersonalReferences"
import Photo from "./Photo"
import Profile from "./Profile"

const IndexLeft = () => {
  return (
    <>
        <div className="p-5">
            <Photo/>
        </div>
        <div className="p-5">
            <Profile />
        </div>
        <div className="p-5">
            <PersonalDates/>
        </div>
        <div className="p-5">
            <JobReferences/>
        </div>
        <div className="p-5">
            <PersonalReferences/>
        </div>
    </>
  )
}

export default IndexLeft
