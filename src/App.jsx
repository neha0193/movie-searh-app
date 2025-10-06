import { Route,Routes } from "react-router-dom"
import Home from "./pages/Home"
import Single from "./pages/Single"
const App = () => {
 
  return (
    <div className="bg-gradient-to-b from-gray-900 via-gray-800 to-black min-h-screen"> 
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/single/:id" element={<Single/>}></Route>
      </Routes>
    </div>
  )
}

export default App