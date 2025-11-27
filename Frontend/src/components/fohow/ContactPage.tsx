
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Mail, Phone, MapPin, Clock, MessageCircle, Send } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import "../fohow/style/contact.css";

export function ContactPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Page header */}
      <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white py-16">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl lg:text-5xl mb-4">Get In Touch</h1>
          <p className="text-xl text-emerald-100 max-w-2xl">
            We're here to help with your wellness journey. Reach out to us anytime.
          </p>
        </div>
      </div>

<div className="container mx-auto px-6 py-12">
  {/* Two-column layout */}
  <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">

    {/* Contact form - LEFT */}
    <div className="contact-form">
      <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
        <h2 className="text-2xl text-slate-900 mb-6">Send Us a Message</h2>

        <form className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm mb-2 text-slate-700">First Name *</label>
              <Input placeholder="John" className="bg-white" />
            </div>
            <div>
              <label className="block text-sm mb-2 text-slate-700">Last Name *</label>
              <Input placeholder="Doe" className="bg-white" />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm mb-2 text-slate-700">Email Address *</label>
              <Input type="email" placeholder="john@example.com" className="bg-white" />
            </div>
            <div>
              <label className="block text-sm mb-2 text-slate-700">Phone Number *</label>
              <Input placeholder="+254 XXX XXX XXX" className="bg-white" />
            </div>
          </div>

          <div>
            <label className="block text-sm mb-2 text-slate-700">Subject</label>
            <Input placeholder="How can we help you?" className="bg-white" />
          </div>

          <div>
            <label className="block text-sm mb-2 text-slate-700">Your Message *</label>
            <Textarea rows={6} placeholder="Tell us what you need..." className="bg-white" />
          </div>

          <Button size="lg" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white">
            <Send className="mr-2 h-5 w-5" />
            Send Message
          </Button>
        </form>
      </div>
    </div>

    {/* Contact info - RIGHT */}
    <div className="contact-card space-y-6">
      {/* Contact Information Card */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200">
        <h3 className="text-xl text-slate-900 mb-6">Contact Information</h3>

        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-emerald-100 rounded-lg">
              <MapPin className="h-6 w-6 text-emerald-600" />
            </div>
            <div>
              <div className="text-sm text-slate-500 mb-1">Visit Us</div>
              <div className="text-slate-900">Nairobi CBD</div>
              <div className="text-sm text-slate-600">Kenya</div>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Phone className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <div className="text-sm text-slate-500 mb-1">Call Us</div>
              <a href="tel:+254111756999" className="text-slate-900 hover:text-emerald-600">
                +254 111 756 999
              </a>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Mail className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <div className="text-sm text-slate-500 mb-1">Email Us</div>
              <a href="mailto:info@fohowwellness.co.ke" className="text-slate-900 hover:text-emerald-600">
                info@fohowwellness.co.ke
              </a>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-amber-100 rounded-lg">
              <Clock className="h-6 w-6 text-amber-600" />
            </div>
            <div>
              <div className="text-sm text-slate-500 mb-1">Working Hours</div>
              <div className="text-slate-900">Mon - Sat</div>
              <div className="text-sm text-slate-600">9:00 AM - 6:00 PM</div>
              <div className="text-sm text-red-600 mt-1">Closed on Sundays</div>
            </div>
          </div>
        </div>
      </div>

      {/* WhatsApp Card */}
      <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-white/20 rounded-lg">
            <MessageCircle className="h-6 w-6" />
          </div>
          <div>
            <div className="text-lg">Chat on WhatsApp</div>
            <div className="text-sm text-green-100">Fast response guaranteed</div>
          </div>
        </div>
        <p className="text-green-50 mb-4">
          Get instant answers to your questions. Our team is available to help you.
        </p>
        <Button className="w-full bg-white text-green-600 hover:bg-green-50">
          <MessageCircle className="mr-2 h-5 w-5" />
          Start WhatsApp Chat
        </Button>
      </div>
    </div>
  </div>

  {/* FULL-WIDTH BIG MAP */}
  <div className="contact-map max-w-7xl mx-auto">
    <div className="bg-white rounded-2xl p-6 border border-slate-2000">
      <h3 className="text-lg text-slate-900 mb-4">Find Us</h3>

      <div className="aspect-[16/6] bg-slate-200 rounded-xl overflow-visible mb-4">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31898.378873310587!2d36.8763006!3d-1.2195399!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f16d4f7d47df1%3A0x6d65c0f1a955a192!2sKasarani!5e0!3m2!1sen!2ske!4v1700000000000"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full border-0"
        ></iframe>
      </div>

      <Button
        variant="outline"
        className="w-full"
        onClick={() =>
          window.open(
            "https://maps.apple.com/?address=Kasarani,%20Nairobi,%20Kenya&ll=-1.2195,36.9033&z=14",
            "_blank"
          )
        }
      >
        <MapPin className="mr-2 h-4 w-4" />
        Get Directions (Google Maps)
      </Button>
    </div>
  </div>
</div>
    </div>
  );
}

// export function ContactPage() {

















//       <div className="container mx-auto px-6 py-12">
//         <div className="grid lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
//           {/* Contact form */}
//           <div className="lg:col-span-2">
//             <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
//               <h2 className="text-2xl text-slate-900 mb-6">Send Us a Message</h2>
              
//               <form className="space-y-6">
//                 <div className="grid md:grid-cols-2 gap-6">
//                   <div>
//                     <label htmlFor="firstName" className="block text-sm mb-2 text-slate-700">
//                       First Name *
//                     </label>
//                     <Input
//                       id="firstName"
//                       placeholder="John"
//                       className="bg-white"
//                     />
//                   </div>
//                   <div>
//                     <label htmlFor="lastName" className="block text-sm mb-2 text-slate-700">
//                       Last Name *
//                     </label>
//                     <Input
//                       id="lastName"
//                       placeholder="Doe"
//                       className="bg-white"
//                     />
//                   </div>
//                 </div>

//                 <div className="grid md:grid-cols-2 gap-6">
//                   <div>
//                     <label htmlFor="email" className="block text-sm mb-2 text-slate-700">
//                       Email Address *
//                     </label>
//                     <Input
//                       id="email"
//                       type="email"
//                       placeholder="john@example.com"
//                       className="bg-white"
//                     />
//                   </div>
//                   <div>
//                     <label htmlFor="phone" className="block text-sm mb-2 text-slate-700">
//                       Phone Number *
//                     </label>
//                     <Input
//                       id="phone"
//                       placeholder="+254 XXX XXX XXX"
//                       className="bg-white"
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <label htmlFor="subject" className="block text-sm mb-2 text-slate-700">
//                     Subject
//                   </label>
//                   <Input
//                     id="subject"
//                     placeholder="How can we help you?"
//                     className="bg-white"
//                   />
//                 </div>

//                 <div>
//                   <label htmlFor="message" className="block text-sm mb-2 text-slate-700">
//                     Your Message *
//                   </label>
//                   <Textarea
//                     id="message"
//                     placeholder="Tell us what you need..."
//                     rows={6}
//                     className="bg-white"
//                   />
//                 </div>

//                 <Button size="lg" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white">
//                   <Send className="mr-2 h-5 w-5" />
//                   Send Message
//                 </Button>
//               </form>
//             </div>
//           </div>

//           {/* Contact information */}
//           <div className="space-y-6">
//             {/* Contact cards */}
//             <div className="bg-white rounded-2xl p-6 border border-slate-200">
//               <h3 className="text-xl text-slate-900 mb-6">Contact Information</h3>
              
//               <div className="space-y-6">
//                 <div className="flex items-start gap-4">
//                   <div className="p-3 bg-emerald-100 rounded-lg">
//                     <MapPin className="h-6 w-6 text-emerald-600" />
//                   </div>
//                   <div>
//                     <div className="text-sm text-slate-500 mb-1">Visit Us</div>
//                     <div className="text-slate-900">Nairobi CBD</div>
//                     <div className="text-sm text-slate-600">Kenya</div>
//                   </div>
//                 </div>

//                 <div className="flex items-start gap-4">
//                   <div className="p-3 bg-blue-100 rounded-lg">
//                     <Phone className="h-6 w-6 text-blue-600" />
//                   </div>
//                   <div>
//                     <div className="text-sm text-slate-500 mb-1">Call Us</div>
//                     <a href="tel:+254XXXXXXXXX" className="text-slate-900 hover:text-emerald-600">
//                       +254 XXX XXX XXX
//                     </a>
//                   </div>
//                 </div>

//                 <div className="flex items-start gap-4">
//                   <div className="p-3 bg-purple-100 rounded-lg">
//                     <Mail className="h-6 w-6 text-purple-600" />
//                   </div>
//                   <div>
//                     <div className="text-sm text-slate-500 mb-1">Email Us</div>
//                     <a href="mailto:info@fohowwellnesskenya.com" className="text-slate-900 hover:text-emerald-600">
//                       info@fohowwellness.co.ke
//                     </a>
//                   </div>
//                 </div>

//                 <div className="flex items-start gap-4">
//                   <div className="p-3 bg-amber-100 rounded-lg">
//                     <Clock className="h-6 w-6 text-amber-600" />
//                   </div>
//                   <div>
//                     <div className="text-sm text-slate-500 mb-1">Working Hours</div>
//                     <div className="text-slate-900">Mon - Sat</div>
//                     <div className="text-sm text-slate-600">9:00 AM - 6:00 PM</div>
//                     <div className="text-sm text-red-600 mt-1">Closed on Sundays</div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* WhatsApp card */}
//             <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-2xl p-6">
//               <div className="flex items-center gap-3 mb-4">
//                 <div className="p-3 bg-white/20 rounded-lg">
//                   <MessageCircle className="h-6 w-6" />
//                 </div>
//                 <div>
//                   <div className="text-lg">Chat on WhatsApp</div>
//                   <div className="text-sm text-green-100">Fast response guaranteed</div>
//                 </div>
//               </div>
//               <p className="text-green-50 mb-4">
//                 Get instant answers to your questions. Our team is available to help you.
//               </p>
//               <Button className="w-full bg-white text-green-600 hover:bg-green-50">
//                 <MessageCircle className="mr-2 h-5 w-5" />
//                 Start WhatsApp Chat
//               </Button>
//             </div>

//             {/* Map placeholder */}
//             <div className="bg-white rounded-2xl p-6 border border-slate-200">
//   <h3 className="text-lg text-slate-900 mb-4">Find Us</h3>

//   <div className="aspect-video bg-slate-200 rounded-xl overflow-hidden mb-4">
//     <iframe
//       src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31898.378873310587!2d36.8763006!3d-1.2195399!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f16d4f7d47df1%3A0x6d65c0f1a955a192!2sKasarani!5e0!3m2!1sen!2ske!4v1700000000000"
//       allowFullScreen
//       loading="lazy"
//       referrerPolicy="no-referrer-when-downgrade"
//       className="w-full h-full border-0"
//     ></iframe>
//   </div>

//   <Button
//     variant="outline"
//     className="w-full"
//     onClick={() =>
//       window.open(
//         "https://maps.apple.com/?address=Kasarani,%20Nairobi,%20Kenya&ll=-1.2195,36.9033&z=14",
//         "_blank"
//       )
//     }
//   >
//     <MapPin className="mr-2 h-4 w-4" />
//     Get Directions (Google Maps)
//   </Button>
// </div>

//           </div>
//         </div>

//       </div>
//     </div>
//   );
// }
