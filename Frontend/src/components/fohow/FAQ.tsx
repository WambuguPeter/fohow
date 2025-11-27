import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export function FAQ() {
  const faqs = [
    {
      question: "Do you deliver outside Nairobi?",
      answer:
        "Yes! We deliver nationwide. Nairobi deliveries take 1–2 days, while other counties take 3–5 days.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept M-Pesa, Visa/Mastercard, bank transfers, and cash on delivery (Nairobi only).",
    },
    {
      question: "Are the products authentic?",
      answer:
        "Absolutely! We're an authorized Independent Fohow Distributor. All products are 100% authentic with ISO certification.",
    },
    {
      question: "Can I book a massage on weekends?",
      answer:
        "Our massage services are available Monday through Saturday, 9 AM to 6 PM. We're closed on Sundays.",
    },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-4xl">
        <h2 className="text-3xl text-slate-900 text-center mb-12">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-slate-50 rounded-xl border border-slate-200"
            >
              {/* Question */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center p-6 text-left"
              >
                <span className="text-lg text-slate-900">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="h-5 w-5 text-emerald-600" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-slate-600" />
                )}
              </button>

              {/* Answer */}
              {openIndex === index && (
                <div className="px-6 pb-6 text-slate-600">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
