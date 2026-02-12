import { useEffect, useRef } from 'react';
import { ArrowRight, CheckCircle, Users, FileCheck, TrendingUp, Sparkles } from 'lucide-react';

interface HeroProps {
  onCheckEligibility: () => void;
}

export function Hero({ onCheckEligibility }: HeroProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = particlesRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle system
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      opacity: number;
    }> = [];

    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 3 + 1,
        opacity: Math.random() * 0.5 + 0.2,
      });
    }

    let animationId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle, i) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(249, 115, 22, ${particle.opacity})`;
        ctx.fill();

        // Draw connections
        particles.slice(i + 1).forEach((other) => {
          const dx = particle.x - other.x;
          const dy = particle.y - other.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 150) {
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(249, 115, 22, ${0.1 * (1 - distance / 150)})`;
            ctx.stroke();
          }
        });
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, []);

  const stats = [
    { icon: FileCheck, value: '50,000+', label: 'Schemes' },
    { icon: Users, value: '1M+', label: 'Beneficiaries' },
    { icon: TrendingUp, value: '98%', label: 'Accuracy' },
  ];

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-orange-50 via-white to-orange-50/50"
    >
      {/* Particle Canvas */}
      <canvas
        ref={particlesRef}
        className="absolute inset-0 pointer-events-none"
      />

      {/* Background Decorations */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-orange-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-300/20 rounded-full blur-3xl" />

      <div className="container-custom relative z-10 pt-24 lg:pt-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 rounded-full animate-fade-in">
              <Sparkles className="w-4 h-4 text-orange-500" />
              <span className="text-sm font-medium text-orange-700">
                AI-Powered Scheme Discovery
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
              Find Government{' '}
              <span className="text-gradient">Schemes</span>{' '}
              You're Eligible For
            </h1>

            {/* Subheadline */}
            <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
              Answer a few questions and our intelligent system will match you with
              welfare schemes, subsidies, and benefits tailored to your profile.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <button
                onClick={onCheckEligibility}
                className="btn-primary flex items-center gap-2 text-base animate-scale-in stagger-3"
              >
                Find Your Schemes
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-3 rounded-lg font-medium text-slate-600 border border-slate-200 hover:border-orange-300 hover:text-orange-500 transition-all duration-200"
              >
                Learn More
              </button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 pt-4">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="flex items-center gap-3 animate-slide-up"
                  style={{ animationDelay: `${500 + index * 100}ms` }}
                >
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-xl text-slate-900">
                      {stat.value}
                    </div>
                    <div className="text-sm text-slate-500">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center gap-4 pt-4">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 border-2 border-white flex items-center justify-center text-white text-xs font-bold"
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <div className="text-sm text-slate-600">
                <span className="font-semibold text-slate-900">10,000+</span> people
                found schemes this week
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative lg:h-[600px] flex items-center justify-center">
            {/* Main Card */}
            <div className="relative w-full max-w-md animate-float">
              {/* Card 1 - Main */}
              <div className="bg-white rounded-3xl shadow-2xl shadow-orange-500/10 p-6 border border-orange-100">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center">
                    <CheckCircle className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl text-slate-900">
                      Scheme Matched!
                    </h3>
                    <p className="text-sm text-slate-500">
                      Based on your profile
                    </p>
                  </div>
                </div>

                {/* Scheme Cards */}
                <div className="space-y-3">
                  {[
                    { name: 'PM Kisan Samman Nidhi', amount: '₹6,000/year', color: 'bg-green-500' },
                    { name: 'Ayushman Bharat', amount: '₹5 lakh cover', color: 'bg-blue-500' },
                    { name: 'PM Awas Yojana', amount: '₹2.67 lakh', color: 'bg-purple-500' },
                  ].map((scheme, i) => (
                    <div
                      key={scheme.name}
                      className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-orange-50 transition-colors cursor-pointer"
                      style={{ animationDelay: `${600 + i * 100}ms` }}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${scheme.color}`} />
                        <span className="font-medium text-slate-700">{scheme.name}</span>
                      </div>
                      <span className="text-sm font-semibold text-orange-500">
                        {scheme.amount}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Progress */}
                <div className="mt-6 pt-6 border-t border-slate-100">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-slate-500">Profile Completion</span>
                    <span className="font-semibold text-orange-500">85%</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full w-[85%] bg-gradient-to-r from-orange-500 to-orange-600 rounded-full" />
                  </div>
                </div>
              </div>

              {/* Floating Card 2 */}
              <div className="absolute -top-8 -right-8 bg-white rounded-2xl shadow-xl p-4 border border-orange-100 animate-float" style={{ animationDelay: '1s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-green-500" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Benefits Unlocked</div>
                    <div className="font-bold text-slate-900">₹50,000+</div>
                  </div>
                </div>
              </div>

              {/* Floating Card 3 */}
              <div className="absolute -bottom-4 -left-8 bg-white rounded-2xl shadow-xl p-4 border border-orange-100 animate-float" style={{ animationDelay: '2s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                    <Users className="w-5 h-5 text-blue-500" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Active Users</div>
                    <div className="font-bold text-slate-900">1M+</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
