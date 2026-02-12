import { useEffect, useRef, useState } from 'react';
import { Brain, Clock, FileText, Target, ArrowRight } from 'lucide-react';

export function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: Brain,
      title: 'Smart Eligibility Checker',
      description: 'AI-powered matching algorithm analyzes your profile against 50,000+ schemes.',
    },
    {
      icon: Target,
      title: 'Accurate Matching',
      description: 'Get precise scheme recommendations based on your demographics and needs.',
    },
    {
      icon: Clock,
      title: 'Real-time Tracking',
      description: 'Track your applications in real-time with status updates and notifications.',
    },
    {
      icon: FileText,
      title: 'Document Assistance',
      description: 'Clear guidance on required documents and step-by-step application help.',
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-padding bg-white overflow-hidden"
    >
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Image */}
          <div
            className={`relative transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'
            }`}
          >
            {/* Decorative Frame */}
            <div className="absolute -inset-4 bg-gradient-to-br from-orange-100 to-orange-50 rounded-3xl transform rotate-3" />
            
            {/* Main Image Container */}
            <div className="relative bg-white rounded-3xl shadow-2xl shadow-orange-500/10 p-8 border border-orange-100">
              <div className="aspect-square bg-gradient-to-br from-orange-50 to-slate-50 rounded-2xl flex items-center justify-center overflow-hidden">
                <div className="relative w-full h-full flex items-center justify-center">
                  {/* Abstract Illustration */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-64 h-64 bg-gradient-to-br from-orange-400/20 to-orange-600/20 rounded-full blur-2xl" />
                  </div>
                  
                  {/* Central Icon */}
                  <div className="relative z-10 text-center">
                    <div className="w-32 h-32 bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl flex items-center justify-center shadow-xl shadow-orange-500/30 mx-auto mb-6 animate-float">
                      <Brain className="w-16 h-16 text-white" />
                    </div>
                    <h3 className="font-display font-bold text-2xl text-slate-900 mb-2">
                      AI-Powered
                    </h3>
                    <p className="text-slate-500">Smart Scheme Matching</p>
                  </div>

                  {/* Floating Elements */}
                  <div className="absolute top-8 left-8 bg-white rounded-xl shadow-lg p-3 animate-float" style={{ animationDelay: '0.5s' }}>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                        <Target className="w-4 h-4 text-green-500" />
                      </div>
                      <span className="text-sm font-medium text-slate-700">98% Accuracy</span>
                    </div>
                  </div>

                  <div className="absolute bottom-8 right-8 bg-white rounded-xl shadow-lg p-3 animate-float" style={{ animationDelay: '1s' }}>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Clock className="w-4 h-4 text-blue-500" />
                      </div>
                      <span className="text-sm font-medium text-slate-700">2 Min Check</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="space-y-8">
            <div
              className={`transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <span className="inline-block px-4 py-1.5 bg-orange-100 text-orange-600 rounded-full text-sm font-medium mb-4">
                About SchemeSeva
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
                Bridging the Gap Between{' '}
                <span className="text-gradient">Citizens</span> and{' '}
                <span className="text-gradient">Government Welfare</span>
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Millions of eligible citizens miss out on government benefits due to lack
                of awareness. Our AI-powered platform analyzes your profile and instantly
                matches you with schemes you're qualified for.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className={`group p-5 bg-slate-50 rounded-2xl hover:bg-orange-50 transition-all duration-300 cursor-pointer ${
                    isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
                  }`}
                  style={{ transitionDelay: `${300 + index * 100}ms` }}
                >
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 group-hover:shadow-md transition-all duration-300">
                    <feature.icon className="w-6 h-6 text-orange-500" />
                  </div>
                  <h3 className="font-display font-semibold text-slate-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div
              className={`transition-all duration-700 delay-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <button className="inline-flex items-center gap-2 text-orange-500 font-semibold hover:text-orange-600 transition-colors group">
                Explore All Schemes
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
