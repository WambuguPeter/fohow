import { Code2 } from "lucide-react";

export function Footer() {
  const footerLinks = [
    {
      title: "Services",
      links: ["Technical Support", "Web Development", "Python Development", "AI Automation"],
    },
    {
      title: "Quick Links",
      links: ["About", "Projects", "Testimonials", "Contact"],
    },
    {
      title: "Resources",
      links: ["Blog", "Case Studies", "FAQs", "Privacy Policy"],
    },
  ];

  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-blue-600 rounded-lg">
                <Code2 className="h-6 w-6" />
              </div>
              <span className="text-xl">TillHappens</span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Empowering businesses with reliable technical solutions and innovative software development.
            </p>
          </div>

          {/* Footer links */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="text-lg mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-slate-400 hover:text-blue-400 transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-slate-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">
              © 2025 TillHappens — All Rights Reserved
            </p>
            <div className="flex gap-6 text-sm text-slate-400">
              <a href="#" className="hover:text-blue-400 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                Privacy Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
