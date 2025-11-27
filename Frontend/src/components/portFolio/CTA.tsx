import { Button } from "./ui/button";
import { MessageCircle, Briefcase } from "lucide-react";

export function CTA() {
  return (
    <section className="py-24 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-700 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTMwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl lg:text-5xl text-white">
            Let's Build Something Powerful Together
          </h2>
          
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Ready to transform your technical challenges into seamless solutions? 
            Let's discuss your project and create something exceptional.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Button
              size="lg"
              className="bg-white text-blue-700 hover:bg-blue-50 px-8 rounded-full shadow-xl"
            >
              <Briefcase className="mr-2 h-5 w-5" />
              Start a Project
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white/10 px-8 rounded-full backdrop-blur-sm"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Chat on WhatsApp
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="grid grid-cols-3 gap-8 pt-12 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl text-white mb-2">⚡</div>
              <div className="text-white/90">Fast Response</div>
            </div>
            <div className="text-center">
              <div className="text-3xl text-white mb-2">🔒</div>
              <div className="text-white/90">Secure Solutions</div>
            </div>
            <div className="text-center">
              <div className="text-3xl text-white mb-2">✓</div>
              <div className="text-white/90">Guaranteed Quality</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
