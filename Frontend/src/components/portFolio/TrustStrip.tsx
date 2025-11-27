import { Code2, Database, Server, Layers, Globe, Terminal } from "lucide-react";

export function TrustStrip() {
  const technologies = [
    { icon: Code2, name: "Python" },
    { icon: Globe, name: "WordPress" },
    { icon: Server, name: "Linux" },
    { icon: Database, name: "Django" },
    { icon: Layers, name: "Flask" },
    { icon: Terminal, name: "cPanel" },
  ];

  return (
    <section className="py-12 bg-slate-50 border-y border-slate-200">
      <div className="container mx-auto px-6">
        <p className="text-center text-slate-600 mb-8">Trusted Technologies & Platforms</p>
        
        <div className="grid grid-cols-3 md:grid-cols-6 gap-8 items-center">
          {technologies.map((tech) => (
            <div
              key={tech.name}
              className="flex flex-col items-center justify-center space-y-2 group"
            >
              <div className="p-4 bg-white rounded-xl shadow-sm group-hover:shadow-md transition-shadow border border-slate-200">
                <tech.icon className="h-8 w-8 text-slate-600 group-hover:text-blue-600 transition-colors" />
              </div>
              <span className="text-sm text-slate-700">{tech.name}</span>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <p className="text-sm text-slate-500">+ cPanel, CWP, CyberPanel, Plesk & more</p>
        </div>
      </div>
    </section>
  );
}
