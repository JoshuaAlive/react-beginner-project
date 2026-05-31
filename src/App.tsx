
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Counter from "./components/Counter";
import Services from "./components/Services";
import About from "./components/About";
import Testimonials from "./components/Testimonials";


function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Home />
      <Counter />
      <Services />
      <About />
      <Testimonials />
      <Footer />
    </>
  )
}

export default App;
