import IndexLeft from "./Components/left/IndexLeft"
import IndexRight from "./Components/right/IndexRight"

const Index = () => {
  return (
    <>
      <div className="w-full min-h-screen flex">
        <div className="w-1/3 bg-gray-700 text-white p-10 flex flex-col justify-center">
            <IndexLeft/>
        </div>
        <div className="w-2/3 bg-white p-12">
            <IndexRight/>
        </div>
      </div>
    </>
  )
}

export default Index
