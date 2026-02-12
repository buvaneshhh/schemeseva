import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';

export function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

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

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      role: 'Farmer',
      location: 'Uttar Pradesh',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
      quote: 'I found 5 schemes I was eligible for through SchemeSeva. The PM Kisan benefit of ₹6,000 has been a great help for my farming needs. The platform is so easy to use!',
      rating: 5,
      scheme: 'PM Kisan Samman Nidhi',
      benefit: '₹6,000/year',
    },
    {
      name: 'Priya Sharma',
      role: 'Student',
      location: 'Rajasthan',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
      quote: 'The application tracking feature saved me so much time. I could see exactly where my scholarship application stood without making multiple trips to the office.',
      rating: 5,
      scheme: 'Post-Matric Scholarship',
      benefit: 'Full tuition fee',
    },
    {
      name: 'Amit Patel',
      role: 'Small Business Owner',
      location: 'Gujarat',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
      quote: 'Thanks to SchemeSeva, I got my MUDRA loan approved within weeks. The document guidance was incredibly helpful. I highly recommend this platform to everyone!',
      rating: 5,
      scheme: 'MUDRA Loan',
      benefit: '₹5 lakh loan',
    },
    {
      name: 'Sunita Devi',
      role: 'Homemaker',
      location: 'Bihar',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
      quote: 'I never knew I was eligible for Ujjwala Yojana until I used this platform. Now my family has clean cooking gas. Thank you SchemeSeva for changing our lives!',
      rating: 5,
      scheme: 'PM Ujjwala Yojana',
      benefit: 'Free LPG connection',
    },
  ];

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section
      ref={sectionRef}
      className="section-padding bg-white overflow-hidden"
    >
      <div className="container-custom">
        {/* Header */}
        <div
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="inline-block px-4 py-1.5 bg-orange-100 text-orange-600 rounded-full text-sm font-medium mb-4">
            Testimonials
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            What Our <span className="text-gradient">Users Say</span>
          </h2>
          <p className="text-lg text-slate-600">
            Real stories from real people who found their benefits through SchemeSeva.
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div
          className={`relative max-w-4xl mx-auto transition-all duration-700 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Quote Icon */}
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center">
            <Quote className="w-10 h-10 text-orange-500" />
          </div>

          {/* Main Card */}
          <div className="relative bg-slate-50 rounded-3xl p-8 sm:p-12 pt-16 mt-8">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${activeIndex * 100}%)` }}
              >
                {testimonials.map((testimonial) => (
                  <div
                    key={testimonial.name}
                    className="w-full flex-shrink-0 px-4"
                  >
                    <div className="text-center">
                      {/* Rating */}
                      <div className="flex justify-center gap-1 mb-6">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-5 h-5 text-yellow-400 fill-yellow-400"
                          />
                        ))}
                      </div>

                      {/* Quote */}
                      <blockquote className="text-lg sm:text-xl text-slate-700 leading-relaxed mb-8 max-w-2xl mx-auto">
                        "{testimonial.quote}"
                      </blockquote>

                      {/* Author */}
                      <div className="flex flex-col items-center">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-lg mb-4"
                        />
                        <h4 className="font-display font-bold text-lg text-slate-900">
                          {testimonial.name}
                        </h4>
                        <p className="text-sm text-slate-500">
                          {testimonial.role} • {testimonial.location}
                        </p>

                        {/* Benefit Badge */}
                        <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-orange-100 rounded-full">
                          <span className="text-xs text-orange-600 font-medium">
                            Received: {testimonial.benefit} from {testimonial.scheme}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prevTestimonial}
                className="w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center text-slate-600 hover:text-orange-500 hover:shadow-lg transition-all"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      activeIndex === index
                        ? 'w-8 bg-orange-500'
                        : 'bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center text-slate-600 hover:text-orange-500 hover:shadow-lg transition-all"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div
          className={`mt-16 flex flex-wrap justify-center gap-8 transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {[
            'Verified Users',
            'Government Recognized',
            'ISO Certified',
            'Data Secure',
          ].map((badge) => (
            <div
              key={badge}
              className="flex items-center gap-2 text-slate-500"
            >
              <div className="w-2 h-2 bg-green-500 rounded-full" />
              <span className="text-sm font-medium">{badge}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
