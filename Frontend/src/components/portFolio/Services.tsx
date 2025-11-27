import { Button } from "./ui/button";
import { Wrench, Code, Workflow, Globe } from "lucide-react";

export function Services() {
  const services = [
    {
      icon: Wrench,
      title: "Technical Support & ICT Troubleshooting",
      description: "Expert technical support for Linux servers, hosting environments, and IT infrastructure. Fast resolution of complex technical issues.",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: Globe,
      title: "Web & WordPress Development",
      description: "Custom WordPress solutions, theme development, plugin customization, and ongoing maintenance for high-performance websites.",
      color: "from-indigo-500 to-indigo-600",
    },
    {
      icon: Code,
      title: "Python & Django/Flask Development",
      description: "Building robust web applications, APIs, and backend systems using Python, Django, and Flask frameworks with modern best practices.",
      color: "from-cyan-500 to-cyan-600",
    },
    {
      icon: Workflow,
      title: "AI Automation & Workflows",
      description: "Streamline your business processes with intelligent automation solutions, workflow optimization, and AI-powered tools.",
      color: "from-purple-500 to-purple-600",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl mb-4">What I Do</h2>
          <p className="text-xl text-slate-600">
            Comprehensive technical solutions tailored to your business needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative bg-white rounded-2xl p-8 border border-slate-200 hover:border-blue-300 transition-all hover:shadow-xl"
            >
              {/* Gradient accent line */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${service.color} rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity`}></div>
              
              <div className="space-y-4">
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${service.color} text-white shadow-lg`}>
                  <service.icon className="h-8 w-8" />
                </div>
                
                <h3 className="text-2xl">{service.title}</h3>
                
                <p className="text-slate-600 leading-relaxed">
                  {service.description}
                </p>
                
                <Button variant="ghost" className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 p-0">
                  Learn More →
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
