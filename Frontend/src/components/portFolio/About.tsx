import { CheckCircle2 } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function About() {
  const highlights = [
    "5+ years of hands-on technical support experience",
    "Expert in Linux server administration & deployment",
    "Proficient in WordPress development & hosting troubleshooting",
    "Skilled in Python, Django, Flask application development",
    "Experienced with cPanel, CWP, CyberPanel, and Plesk",
    "Passionate about AI automation and workflow optimization",
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
          {/* Image side */}
          <div className="order-2 lg:order-1">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-blue-200 to-indigo-200 rounded-3xl opacity-50 blur-2xl"></div>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1763568258191-4095520e045b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3b3Jrc3BhY2UlMjBsYXB0b3AlMjBjb2Rpbmd8ZW58MXx8fHwxNzY0MDY3MTc1fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Piento at work"
                  className="w-full h-[500px] object-cover"
                />
              </div>
            </div>
          </div>

          {/* Content side */}
          <div className="space-y-8 order-1 lg:order-2">
            <div className="space-y-4">
              <div className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full">
                About Me
              </div>
              <h2 className="text-4xl">
                Building Solutions That Drive Real Results
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                I'm Piento Pitelo, founder of TillHappens, with a passion for solving complex technical 
                challenges and creating efficient, scalable solutions. My journey in technology has been 
                driven by a commitment to excellence and a desire to empower businesses through reliable 
                technical support and innovative software development.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                From troubleshooting critical server issues to building custom web applications, I bring 
                a comprehensive skill set that bridges technical support, development, and system 
                administration. My goal is simple: ensure your technology works seamlessly so you can 
                focus on growing your business.
              </p>
            </div>

            {/* Why Choose Me section */}
            <div className="space-y-4 pt-4">
              <h3 className="text-2xl">Why Choose Me?</h3>
              <div className="space-y-3">
                {highlights.map((highlight, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
