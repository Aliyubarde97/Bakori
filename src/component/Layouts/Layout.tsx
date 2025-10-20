import type { ReactNode } from "react"
import Footer from "../Footer/Footer"
import Navbar from "../Navigation/Navbar"



interface LayoutProps{
    children: ReactNode
}
const Layouts = ({children}:LayoutProps) => {
    
  return (
    <>
    <div>
        <Navbar/>
        {children}
        <Footer/>
    </div>
    </>
  )
}

export default Layouts
