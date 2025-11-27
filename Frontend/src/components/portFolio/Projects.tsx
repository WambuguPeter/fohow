import { Button } from "./ui/button";
import { ExternalLink } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Projects() {
  const projects = [
    {
      title: "E-Commerce WordPress Site",
      description: "Full-featured WooCommerce store with custom theme development, payment gateway integration, and performance optimization.",
      image: "https://images.unsplash.com/photo-1722596627369-a743837c7176?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3JkcHJlc3MlMjB3ZWJzaXRlJTIwZGVzaWdufGVufDF8fHx8MTc2NDA2NzE3NXww&ixlib=rb-4.1.0&q=80&w=1080",
      tags: ["WordPress", "WooCommerce", "PHP"],
    },
    {
      title: "Django Exam Results Portal",
      description: "Secure web portal for managing and displaying student exam results with role-based access control and automated reporting.",
      image: "https://images.unsplash.com/photo-1660616246653-e2c57d1077b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxweXRob24lMjBjb2RpbmclMjBzY3JlZW58ZW58MXx8fHwxNzY0MDY3MTc1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      tags: ["Django", "Python", "PostgreSQL"],
    },
    {
      title: "Python Feedback Collector",
      description: "Automated feedback collection system with data analysis, email notifications, and dashboard visualization for business insights.",
      image: "https://images.unsplash.com/photo-1627634771121-fa3db5779f60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMHByb2plY3R8ZW58MXx8fHwxNzY0MDUzMzE2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      tags: ["Python", "Flask", "API"],
    },
    {
      title: "Server Migration & Deployment",
      description: "Complete server infrastructure setup and migration for multiple client websites with zero downtime and enhanced security.",
      image: "https://images.unsplash.com/photo-1763568258191-4095520e045b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3b3Jrc3BhY2UlMjBsYXB0b3AlMjBjb2Rpbmd8ZW58MXx8fHwxNzY0MDY3MTc1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      tags: ["Linux", "cPanel", "DevOps"],
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl mb-4">Featured Projects</h2>
          <p className="text-xl text-slate-600">
            A showcase of successful projects that demonstrate technical expertise and problem-solving capabilities
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-blue-300 transition-all hover:shadow-xl"
            >
              <div className="relative overflow-hidden aspect-video">
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              
              <div className="p-6 space-y-4">
                <h3 className="text-2xl">{project.title}</h3>
                
                <p className="text-slate-600">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <Button variant="outline" className="w-full group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-colors">
                  View Project <ExternalLink className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
