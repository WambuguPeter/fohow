import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { Header } from "./components/fohow/Header";
import { Footer } from "./components/fohow/Footer";

import { HomeHero } from "./components/fohow/HomeHero";
import { ThreePrinciples } from "./components/fohow/ThreePrinciples";
import { FeaturedProducts } from "./components/fohow/FeaturedProducts";
import { BioEnergyMassage } from "./components/fohow/BioEnergyMassage";
import { BusinessOpportunity } from "./components/fohow/BusinessOpportunity";
import { Testimonials } from "./components/fohow/Testimonials";
import { FAQ } from "./components/fohow/FAQ";

import SignInPage from "./components/fohow/SignInPage";
import SignUpPage from "./components/fohow/SignUpPage";
import ShopPage from "./components/fohow/ShopPage";
// import { ShopPage } from "./components/fohow/ShopPage";
import { ProductDetail } from "./components/fohow/ProductDetail";
import { BookingPage } from "./components/fohow/BookingPage";
import { ContactPage } from "./components/fohow/ContactPage";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Header />

        <Routes>
          {/* Home Page */}
          <Route
            path="/"
            element={
              <>
                <HomeHero />
                <ThreePrinciples />
                <FeaturedProducts />
                <BioEnergyMassage />
                <BusinessOpportunity />
                <Testimonials />
                <FAQ />
              </>
            }
          />

          {/* Sub Pages */}
          <Route path="/signin" element={<SignInPage />} />
          <Route path="/signup" element={<SignUpPage />} />

          <Route path="/shop" element={<ShopPage />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/business" element={<BusinessOpportunity />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}
