import { Button } from "../ui/button";
import { ShoppingCart, Phone, Menu, User, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import BecomeMemberModal from "./BecomeMemberModal";
import UserMenu from "./UserMenu";

export function Header() {
  const [openModal, setOpenModal] = useState(false);

  return (
    <>
      {/* Top bar */}
      <div className="bg-emerald-700 text-white py-2 text-sm">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <span>+254 111 756 999</span>
            </div>
            <span>🇰🇪 Free Delivery in Nairobi | M-Pesa Accepted</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="#" className="hover:text-yellow-300">Track Order</Link>
            <span>|</span>
            <Link to="#" className="hover:text-yellow-300">Help</Link>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-lg flex items-center justify-center">
                <span className="text-white text-xl">福</span>
              </div>
              <div>
                <div className="text-xl text-slate-900">Fohow Wellness Kenya</div>
                <div className="text-xs text-emerald-600">Independent Distributor</div>
              </div>
            </Link>

            {/* Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              <Link to="/" className="text-slate-700 hover:text-emerald-600 transition-colors">Home</Link>
              <Link to="/shop" className="text-slate-700 hover:text-emerald-600 transition-colors">Shop Products</Link>
              <Link to="/booking" className="text-slate-700 hover:text-emerald-600 transition-colors">Book Therapy</Link>
              <Link to="/business" className="text-slate-700 hover:text-emerald-600 transition-colors">Business Opportunity</Link>
              <Link to="/contact" className="text-slate-700 hover:text-emerald-600 transition-colors">Contact Us</Link>
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="hidden md:flex">
                <Search className="h-5 w-5" />
              </Button>

              <UserMenu />


              {/* <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
              </Button> */}

              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 bg-emerald-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  0
                </span>
              </Button>

              <>
              <Button
              size="lg"
              className="hidden lg:flex bg-emerald-600 hover:bg-emerald-700 text-white"
              onClick={() => setOpenModal(true)}
              >
                Become a Member
              </Button>
              
              <BecomeMemberModal
              isOpen={openModal}
              onClose={() => setOpenModal(false)}
              />
              </>


              {/* <Button className="hidden lg:flex bg-emerald-600 hover:bg-emerald-700 text-white">
                Become a Member
              </Button> */}
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu className="h-6 w-6" />
              </Button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
