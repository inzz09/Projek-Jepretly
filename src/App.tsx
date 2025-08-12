import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/header";
import Hero from "./components/hero";
import About from "./components/about";
import Partner from "./components/partner";
import Price from "./components/price";
import Contact from "./components/contact";
import Footer from "./components/footer";
import ProductDetail from "./page/brg";

function App() {
  return (
    <Router>
      <Routes>
        {/* Halaman utama */}
        <Route
          path="/"
          element={
            <div className="min-h-screen bg-white font-sans">
              <Header />
              <Hero />
              <About />
              <Partner />
              <Price />
              <Contact />
              <Footer />
            </div>
          }
        />

        {/* Halaman detail produk dinamis */}
        <Route path="/page/brg/:id" element={<ProductDetail />} />
      </Routes>
    </Router>
  );
}

export default App;
