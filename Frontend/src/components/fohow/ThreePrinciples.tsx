import { Activity, Droplet, Sparkles } from "lucide-react";

export function ThreePrinciples() {
  const principles = [
    {
      icon: Activity,
      title: "Regulating (调理)",
      description: "Restore balance to your body's systems—immune, circulatory, hormonal—using bio-energy technology and herbal formulations.",
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
    },
    {
      icon: Droplet,
      title: "Clearing (清除)",
      description: "Eliminate toxins, free radicals, and blockages in meridians (energy channels) to allow natural healing.",
      color: "from-emerald-500 to-emerald-600",
      bgColor: "bg-emerald-50",
      iconBg: "bg-emerald-100",
      iconColor: "text-emerald-600",
    },
    {
      icon: Sparkles,
      title: "Nourishing (滋养)",
      description: "Replenish vital nutrients, strengthen organs, and boost resilience with Cordyceps, Lingzhi, and other adaptogens.",
      color: "from-amber-500 to-amber-600",
      bgColor: "bg-amber-50",
      iconBg: "bg-amber-100",
      iconColor: "text-amber-600",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full mb-4">
            The Fohow Philosophy
          </div>
          <h2 className="text-4xl text-slate-900 mb-4">
            The Three Principles of Yang-Sheng
          </h2>
          <p className="text-xl text-slate-600">
            Based on 5,000 years of Traditional Chinese Medicine wisdom, Fohow's approach 
            helps your body heal itself naturally through three essential steps.
          </p>
        </div>

        {/* Principles grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {principles.map((principle, index) => (
            <div
              key={index}
              className={`${principle.bgColor} rounded-2xl p-8 border-2 border-transparent hover:border-emerald-300 transition-all duration-300 group`}
            >
              <div className="space-y-6">
                {/* Icon */}
                <div className={`inline-flex p-4 rounded-xl ${principle.iconBg}`}>
                  <principle.icon className={`h-8 w-8 ${principle.iconColor}`} />
                </div>

                {/* Title */}
                <h3 className="text-2xl text-slate-900">
                  {principle.title}
                </h3>

                {/* Description */}
                <p className="text-slate-700 leading-relaxed">
                  {principle.description}
                </p>

                {/* Number indicator */}
                <div className="pt-4">
                  <div className={`w-12 h-1 bg-gradient-to-r ${principle.color} rounded-full group-hover:w-full transition-all duration-300`}></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-slate-600 mb-4">
            Experience the transformation that thousands across Kenya have discovered
          </p>
          <div className="flex justify-center gap-2 text-2xl">
            <span>🌿</span>
            <span>⚡</span>
            <span>💪</span>
          </div>
        </div>
      </div>
    </section>
  );
}
