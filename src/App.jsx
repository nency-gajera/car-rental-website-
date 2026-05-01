import Navbar from "./layouts/Navbar/Navbar"
import "./App.css";
import AOS from "aos"
import "aos/dist/aos.css"
import { useEffect } from "react"
import MainRoutes from "./routes/MainRoutes";
import ScrollToTop from "./shared/components/ScrollToTop";
import Footer from "./layouts/Footer/Footer";

function App() {

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-out-cubic",
      offset: 120
    });
  }, []);

  return (
    <>
      <Navbar />
      <ScrollToTop />
      <MainRoutes />
      <Footer />
    </>
  )
}

export default App
