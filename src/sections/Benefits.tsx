import { useEffect, useRef, useState } from 'react';
import { Clock, Target, TrendingUp, FileText, Shield, Headphones, Zap, Award } from 'lucide-react';

export function Benefits() {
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

  const benefits = [
    {
      icon: Clock,
      title: 'Time Saving',
      description: 'No more browsing multiple websites. Get all scheme information in one place within minutes.',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      icon: Target,
      title: 'Accurate Matching',
      description: 'Our AI ensures you only see schemes you are actually eligible for, saving you time and effort.',
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      icon: TrendingUp,
      title: 'Easy Tracking',
      description: 'Track all your applications in real-time with status updates and timely notifications.',
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
    },
    {
      icon: FileText,
      title: 'Document Help',
      description: 'Get clear guidance on required documents and how to prepare them for each scheme.',
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50',
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'Your data is encrypted and secure. We never share your information with third parties.',
      color: 'from-red-500 to-red-600',
      bgColor: 'bg-red-50',
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Get help anytime with our dedicated support team ready to assist you with queries.',
      color: 'from-teal-500 to-teal-600',
      bgColor: 'bg-teal-50',
    },
    {
      icon: Zap,
      title: 'Instant Alerts',
      description: 'Never miss a deadline. Get instant notifications about new schemes and last dates.',
      color: 'from-yellow-500 to-yellow-600',
      bgColor: 'bg-yellow-50',
    },
    {
      icon: Award,
      title: 'Verified Information',
      description: 'All scheme details are verified and updated regularly from official government sources.',
      color: 'from-indigo-500 to-indigo-600',
      bgColor: 'bg-indigo-50',
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="section-padding bg-slate-50 overflow-hidden"
    >
      <div className="container-custom">
        {/* Header */}
        <div
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="inline-block px-4 py-1.5 bg-orange-100 text-orange-600 rounded-full text-sm font-medium mb-4">
            Why Choose Us
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Benefits of Using <span className="text-gradient">SchemeSeva</span>
          </h2>
          <p className="text-lg text-slate-600">
            Discover why millions of citizens trust our platform to find and apply for government schemes.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className={`group relative bg-white rounded-2xl p-6 border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              {/* Icon */}
              <div
                className={`w-14 h-14 ${benefit.bgColor} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
              >
                <benefit.icon
                  className="w-7 h-7"
                  style={{
                    color:
                      index === 0
                        ? '#3b82f6'
                        : index === 1
                        ? '#a855f7'
                        : index === 2
                        ? '#22c55e'
                        : index === 3
                        ? '#f97316'
                        : index === 4
                        ? '#ef4444'
                        : index === 5
                        ? '#14b8a6'
                        : index === 6
                        ? '#eab308'
                        : '#6366f1',
                  }}
                />
              </div>

              {/* Content */}
              <h3 className="font-display font-bold text-lg text-slate-900 mb-3 group-hover:text-orange-500 transition-colors">
                {benefit.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {benefit.description}
              </p>

              {/* Hover Gradient Border */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" 
                style={{
                  background: `linear-gradient(135deg, ${
                    index === 0 ? '#3b82f620' : index === 1 ? '#a855f720' : index === 2 ? '#22c55e20' : index === 3 ? '#f9731620' : index === 4 ? '#ef444420' : index === 5 ? '#14b8a620' : index === 6 ? '#eab30820' : '#6366f120'
                  }, transparent)`,
                }}
              />
            </div>
          ))}
        </div>

        {/* Stats Bar */}
        <div
          className={`mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6 p-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl text-white transition-all duration-700 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {[
            { value: '50K+', label: 'Schemes Listed' },
            { value: '1M+', label: 'Happy Users' },
            { value: '98%', label: 'Accuracy Rate' },
            { value: '24/7', label: 'Support Available' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-3xl sm:text-4xl font-bold mb-1">{stat.value}</div>
              <div className="text-orange-100 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
