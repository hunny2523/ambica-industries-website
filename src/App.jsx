import { Route, Routes } from "react-router-dom"
import Home from "./pages/home/Home"
import Navbar from "./components/navbar/Navbar"
import Footer from "./components/footer/Footer"
import About from "./pages/about/About"
import Machinery from "./pages/machinery/Machinery"


function App() {

  return (
    <>
      <Navbar />
      <div style={{ marginBottom: "25rem" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/machines" element={<Machinery />} />
        </Routes>
      </div>
      <Footer />

    </>
  )
}

export default App
