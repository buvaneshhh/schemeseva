import { useEffect, useRef, useState } from 'react';
import { UserPlus, ClipboardList, Search, FileCheck, CheckCircle2 } from 'lucide-react';

export function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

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

  useEffect(() => {
    if (isVisible) {
      const interval = setInterval(() => {
        setActiveStep((prev) => (prev + 1) % steps.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isVisible]);

  const steps = [
    {
      icon: UserPlus,
      number: '01',
      title: 'Create Your Profile',
      description: 'Enter your basic details like age, income, occupation, and location. Takes just 2 minutes.',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      icon: ClipboardList,
      number: '02',
      title: 'Answer Questions',
      description: 'Our AI asks relevant questions to understand your eligibility for various schemes.',
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      icon: Search,
      number: '03',
      title: 'Get Matches',
      description: 'See all schemes you are eligible for with detailed information about benefits.',
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50',
    },
    {
      icon: FileCheck,
      number: '04',
      title: 'Apply & Track',
      description: 'Apply directly through our platform and track your application status in real-time.',
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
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
            How It Works
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Get Matched with Schemes in{' '}
            <span className="text-gradient">4 Simple Steps</span>
          </h2>
          <p className="text-lg text-slate-600">
            Our streamlined process makes it easy to discover and apply for government schemes.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line - Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-slate-200 -translate-y-1/2">
            <div
              className="h-full bg-gradient-to-r from-blue-500 via-purple-500 via-orange-500 to-green-500 transition-all duration-500"
              style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
            />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className={`relative transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${300 + index * 150}ms` }}
                onMouseEnter={() => setActiveStep(index)}
              >
                <div
                  className={`relative bg-white rounded-3xl p-6 shadow-lg transition-all duration-300 ${
                    activeStep === index
                      ? 'shadow-xl scale-105'
                      : 'hover:shadow-xl hover:-translate-y-1'
                  }`}
                >
                  {/* Step Number */}
                  <div
                    className={`absolute -top-4 left-6 w-10 h-10 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white font-bold shadow-lg transition-transform duration-300 ${
                      activeStep === index ? 'scale-110' : ''
                    }`}
                  >
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div
                    className={`w-16 h-16 ${step.bgColor} rounded-2xl flex items-center justify-center mb-4 mt-4 transition-transform duration-300 ${
                      activeStep === index ? 'scale-110' : ''
                    }`}
                  >
                    <step.icon className={`w-8 h-8 text-transparent bg-clip-text bg-gradient-to-br ${step.color}`} style={{ color: 'inherit' }} />
                    <step.icon className={`w-8 h-8`} style={{ 
                      color: index === 0 ? '#3b82f6' : index === 1 ? '#a855f7' : index === 2 ? '#f97316' : '#22c55e'
                    }} />
                  </div>

                  {/* Content */}
                  <h3 className="font-display font-bold text-xl text-slate-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {step.description}
                  </p>

                  {/* Active Indicator */}
                  {activeStep === index && (
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1">
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                    </div>
                  )}
                </div>

                {/* Pulse Effect */}
                {activeStep === index && (
                  <div className="absolute inset-0 rounded-3xl bg-orange-500/10 animate-ping" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Progress Indicator */}
        <div className="flex justify-center gap-2 mt-12">
          {steps.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveStep(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                activeStep === index
                  ? 'w-8 bg-orange-500'
                  : 'bg-slate-300 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
