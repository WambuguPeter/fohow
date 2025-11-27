import { Button } from "../ui/button";
import { Calendar, Clock, MapPin, User, Phone, Mail, CreditCard } from "lucide-react";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Calendar as CalendarComponent } from "../ui/calendar";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { useState } from "react";

export function BookingPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [selectedDuration, setSelectedDuration] = useState<string>("60");

  const timeSlots = [
    "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
    "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Page header */}
      <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white py-16">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl lg:text-5xl mb-4">Book Your Bio-Energy Massage</h1>
          <p className="text-xl text-emerald-100 max-w-2xl">
            Experience needle-free acupuncture therapy. Select your preferred date and time below.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Booking form */}
          <div className="lg:col-span-2 space-y-8">
            {/* Service selection */}
            <div className="bg-white rounded-2xl p-8 border border-slate-200">
              <h2 className="text-2xl text-slate-900 mb-6">Select Service Duration</h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div
                  onClick={() => setSelectedDuration("30")}
                  className={`p-6 rounded-xl border-2 cursor-pointer transition-all ${
                    selectedDuration === "30"
                      ? "border-emerald-600 bg-emerald-50"
                      : "border-slate-200 hover:border-emerald-300"
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 bg-emerald-100 rounded-lg">
                      <Clock className="h-6 w-6 text-emerald-600" />
                    </div>
                    {selectedDuration === "30" && (
                      <div className="w-6 h-6 bg-emerald-600 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm">✓</span>
                      </div>
                    )}
                  </div>
                  <h3 className="text-xl text-slate-900 mb-2">30 Minutes</h3>
                  <p className="text-sm text-slate-600 mb-4">Quick relief session</p>
                  <div className="text-2xl text-slate-900">KES 1,500</div>
                </div>

                <div
                  onClick={() => setSelectedDuration("60")}
                  className={`p-6 rounded-xl border-2 cursor-pointer transition-all ${
                    selectedDuration === "60"
                      ? "border-emerald-600 bg-emerald-50"
                      : "border-slate-200 hover:border-emerald-300"
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 bg-emerald-100 rounded-lg">
                      <Clock className="h-6 w-6 text-emerald-600" />
                    </div>
                    {selectedDuration === "60" && (
                      <div className="w-6 h-6 bg-emerald-600 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm">✓</span>
                      </div>
                    )}
                  </div>
                  <h3 className="text-xl text-slate-900 mb-2">60 Minutes</h3>
                  <p className="text-sm text-slate-600 mb-4">Full body treatment</p>
                  <div className="text-2xl text-slate-900">KES 2,500</div>
                  <div className="inline-block mt-2 px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs">
                    Recommended
                  </div>
                </div>
              </div>
            </div>

            {/* Date and time selection */}
            <div className="bg-white rounded-2xl p-8 border border-slate-200">
              <h2 className="text-2xl text-slate-900 mb-6">Select Date & Time</h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                {/* Calendar */}
                <div>
                  <h3 className="text-lg mb-4 text-slate-900">Choose Date</h3>
                  <CalendarComponent
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    className="rounded-xl border border-slate-200"
                  />
                </div>

                {/* Time slots */}
                <div>
                  <h3 className="text-lg mb-4 text-slate-900">Available Times</h3>
                  <div className="grid grid-cols-2 gap-3 max-h-96 overflow-y-auto">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`p-3 rounded-lg border-2 transition-all ${
                          selectedTime === time
                            ? "border-emerald-600 bg-emerald-50 text-emerald-900"
                            : "border-slate-200 hover:border-emerald-300 text-slate-700"
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Personal details */}
            <div className="bg-white rounded-2xl p-8 border border-slate-200">
              <h2 className="text-2xl text-slate-900 mb-6">Your Details</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm mb-2 text-slate-700">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <Input
                      placeholder="John Doe"
                      className="pl-10"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm mb-2 text-slate-700">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <Input
                      placeholder="+254 XXX XXX XXX"
                      className="pl-10"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm mb-2 text-slate-700">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <Input
                      type="email"
                      placeholder="john@example.com"
                      className="pl-10"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm mb-2 text-slate-700">
                    Special Requests (Optional)
                  </label>
                  <Textarea
                    placeholder="Any specific areas of concern or special requirements..."
                    rows={4}
                  />
                </div>
              </div>
            </div>

            {/* Payment */}
            <div className="bg-white rounded-2xl p-8 border border-slate-200">
              <h2 className="text-2xl text-slate-900 mb-6">Payment</h2>
              
              <div className="space-y-4">
                <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-slate-700">Service Amount</span>
                    <span className="text-lg text-slate-900">
                      KES {selectedDuration === "30" ? "1,500" : "2,500"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mb-2 pb-2 border-b border-emerald-300">
                    <span className="text-slate-700">Deposit Required (50%)</span>
                    <span className="text-lg text-emerald-700">
                      KES {selectedDuration === "30" ? "750" : "1,250"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-900">Pay on Appointment</span>
                    <span className="text-lg text-slate-900">
                      KES {selectedDuration === "30" ? "750" : "1,250"}
                    </span>
                  </div>
                </div>

                <div className="p-4 bg-white rounded-xl border-2 border-green-500">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-green-100 rounded">
                      <CreditCard className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <div className="text-slate-900">Pay Deposit via M-Pesa</div>
                      <div className="text-sm text-slate-600">Secure payment • Instant confirmation</div>
                    </div>
                  </div>
                  <div className="text-sm text-slate-600">
                    You'll receive M-Pesa STK push after clicking "Confirm Booking"
                  </div>
                </div>
              </div>
            </div>

            {/* Confirm button */}
            <Button size="lg" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-6">
              <Calendar className="mr-2 h-5 w-5" />
              Confirm Booking & Pay Deposit
            </Button>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Summary card */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200">
                <h3 className="text-xl text-slate-900 mb-4">Booking Summary</h3>
                
                <div className="space-y-4">
                  <div className="pb-4 border-b border-slate-200">
                    <div className="text-sm text-slate-500 mb-1">Service</div>
                    <div className="text-slate-900">Bio-Energy Meridian Massage</div>
                    <div className="text-sm text-emerald-600">
                      {selectedDuration} minutes
                    </div>
                  </div>

                  {date && (
                    <div className="pb-4 border-b border-slate-200">
                      <div className="text-sm text-slate-500 mb-1">Date</div>
                      <div className="text-slate-900">
                        {date.toLocaleDateString('en-GB', { 
                          weekday: 'long', 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </div>
                    </div>
                  )}

                  {selectedTime && (
                    <div className="pb-4 border-b border-slate-200">
                      <div className="text-sm text-slate-500 mb-1">Time</div>
                      <div className="text-slate-900">{selectedTime}</div>
                    </div>
                  )}

                  <div className="pb-4 border-b border-slate-200">
                    <div className="text-sm text-slate-500 mb-1">Location</div>
                    <div className="text-slate-900">Nairobi CBD</div>
                  </div>

                  <div>
                    <div className="text-sm text-slate-500 mb-1">Total Amount</div>
                    <div className="text-2xl text-slate-900">
                      KES {selectedDuration === "30" ? "1,500" : "2,500"}
                    </div>
                    <div className="text-sm text-emerald-600 mt-1">
                      Deposit: KES {selectedDuration === "30" ? "750" : "1,250"}
                    </div>
                  </div>
                </div>
              </div>

              {/* Location card */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200">
                <h3 className="text-lg text-slate-900 mb-4">Our Location</h3>
                
                <div className="aspect-video bg-slate-200 rounded-xl mb-4 overflow-hidden">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1529088512498-64b87b354b8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY3VwdW5jdHVyZSUyMG1lcmlkaWFuJTIwdGhlcmFweXxlbnwxfHx8fDE3NjQwNzIxNDh8MA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Location"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-1" />
                  <div>
                    <div className="text-slate-900 mb-1">Fohow Wellness Center</div>
                    <div className="text-sm text-slate-600">
                      Nairobi CBD, Kenya
                    </div>
                  </div>
                </div>
              </div>

              {/* Help card */}
              <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-200">
                <h3 className="text-lg text-slate-900 mb-3">Need Help?</h3>
                <p className="text-sm text-slate-700 mb-4">
                  Have questions about the booking or the service?
                </p>
                <Button variant="outline" className="w-full border-emerald-600 text-emerald-700 hover:bg-emerald-100">
                  <Phone className="mr-2 h-4 w-4" />
                  Call Us: +254 XXX XXX XXX
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
