import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Header/page';
import Footer from './components/Footer/page';
import Hero from './components/Hero/page';
import FeaturedProducts from './components/FeaturedProducts/page';
import AboutPreview from './components/AboutPreview/page';
import ContactBar from './components/ContactBar/page';
import About from './pages/About/page';
import Contact from './pages/Contact/page';
import Dashboard from './pages/Dashboard/page';
import Login from './pages/Login/page';
import Products from './pages/Products/page';
import Signup from './pages/Signup/page';

/* ── Home page (inline — no separate file needed) ── */
function Home() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <AboutPreview />
      <ContactBar />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <div className="app-shell">
            <Header />
            <main className="app-main">
              <Routes>
                <Route path="/"          element={<Home />} />
                <Route path="/about"     element={<About />} />
                <Route path="/contact"   element={<Contact />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/login"     element={<Login />} />
                <Route path="/products"  element={<Products />} />
                <Route path="/signup"    element={<Signup />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
