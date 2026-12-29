
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider, useLanguage } from "./i18n";

// Layout
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import BrandProducts from "./pages/BrandProducts";
import ProductDetail from "./pages/ProductDetail";
import Contact from "./pages/Contact";

// Styles
import "./App.css";

function AppContent() {
  const { t } = useLanguage();

  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />

            {/* HALAMAN PRODUK BERDASARKAN MEREK */}
            <Route
              path="/products/brand/:brandId"
              element={<BrandProducts />}
            />

            {/* HALAMAN DETAIL PRODUK */}
            <Route
              path="/products/:id"
              element={<ProductDetail />}
            />

            <Route path="/contact" element={<Contact />} />

            {/* 404 */}
            <Route
              path="*"
              element={
                <div className="not-found">
                  <h1>404</h1>
                  <p>{t("page_not_found")}</p>
                </div>
              }
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;
