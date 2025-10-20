import { Navigate, Route, BrowserRouter as Router, Routes  } from "react-router"
import Layouts from "./component/Layouts/Layout"
import Home from "./pages/Home/Home"

function App() {
  


  return (
    <>
      <Router>
                <Routes>
                  <Route path="/" element={<Layouts><Home/></Layouts>} />
                  <Route path="*" element={<Navigate to='/'/>}/>
                            </Routes>
                          </Router>
    </>
  )
}

export default App
