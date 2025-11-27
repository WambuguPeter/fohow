import { Button } from "../ui/button";
import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Youtube, Phone, Mail, MapPin, MessageCircle } from "lucide-react";


export function Footer() {
  const productLinks = ["Oral Liquids", "Women's Health", "Bio-Energy Devices", "Gift Sets", "Special Offers"];
  const companyLinks = ["About TCM", "Our Story", "Shipping & Delivery", "Returns Policy", "FAQ"];
  const opportunityLinks = ["Become a Distributor", "Training Resources", "Success Stories", "Compensation Plan"];

  return (
    <footer className="bg-slate-900 text-white">
      {/* Main footer */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand section */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-lg flex items-center justify-center">
                <span className="text-white text-xl">福</span>
              </div>
              <div>
                <div className="text-xl">Fohow Wellness Kenya</div>
                <div className="text-xs text-emerald-400">Independent Distributor</div>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Empowering Kenyans with Traditional Chinese Medicine solutions since 1999. 
              Your trusted partner for natural health and wellness.
            </p>
            
            {/* Social links */}
            <div className="flex gap-3">
              <Button variant="ghost" size="icon" className="hover:bg-emerald-600 hover:text-white rounded-full">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-emerald-600 hover:text-white rounded-full">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-emerald-600 hover:text-white rounded-full">
                <Twitter className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-emerald-600 hover:text-white rounded-full">
                <Youtube className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-lg mb-4">Shop Products</h4>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link}>
                  <a href="./" className="text-slate-400 hover:text-emerald-400 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>

            {/* <Link
  to={`/shop?product=${encodeURIComponent(product)}`}
  className="text-slate-400 hover:text-emerald-400 transition-colors"
>
  {product}
</Link> */}
          </div>

          {/* Company */}
          <div>
            <h4 className="text-lg mb-4">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg mb-4">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-emerald-400 flex-shrink-0 mt-1" />
                <div className="text-slate-400">
                  Nairobi CBD<br />
                  Kenya
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-emerald-400 flex-shrink-0" />
                <a href="tel:+254111756999" className="text-slate-400 hover:text-emerald-400">
                  +254 111 756 999
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-emerald-400 flex-shrink-0" />
                <a href="mailto:info@fohowwellnesskenya.com" className="text-slate-400 hover:text-emerald-400">
                  info@fohowwellness.co.ke
                </a>
              </div>
              <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                <MessageCircle className="mr-2 h-4 w-4" />
                WhatsApp Us
              </Button>
            </div>
          </div>
        </div>

        {/* Payment methods */}
        <div className="border-t border-slate-800 pt-8">
          <div className="text-center mb-6">
            <p className="text-slate-400 mb-4">We Accept</p>
            <div className="flex justify-center items-center gap-6 flex-wrap">
              <div className="px-6 py-3 bg-slate-800 rounded-lg border border-slate-700">
                <span className="text-green-400">M-PESA</span>
              </div>
              <div className="px-6 py-3 bg-slate-800 rounded-lg border border-slate-700">
                <span className="text-slate-300">Visa</span>
              </div>
              <div className="px-6 py-3 bg-slate-800 rounded-lg border border-slate-700">
                <span className="text-slate-300">Mastercard</span>
              </div>
              <div className="px-6 py-3 bg-slate-800 rounded-lg border border-slate-700">
                <span className="text-slate-300">Bank Transfer</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800">
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm text-center md:text-left">
              © 2025 Fohow Wellness Kenya — Independent Fohow Distributor. All Rights Reserved.
            </p>
            <div className="flex gap-6 text-sm text-slate-400">
              <a href="#" className="hover:text-emerald-400 transition-colors">
                Terms & Conditions
              </a>
              <a href="#" className="hover:text-emerald-400 transition-colors">
                Privacy Policy
              </a>
            </div>
          </div>
          
          {/* Disclaimer */}
          <div className="mt-4 text-center">
            <p className="text-xs text-slate-500">
              This website is operated by an Independent Fohow Distributor. Products and services are provided independently. 
              These statements have not been evaluated by the Pharmacy and Poisons Board of Kenya.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
