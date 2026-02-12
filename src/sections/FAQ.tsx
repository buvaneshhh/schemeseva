import { useEffect, useRef, useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export function FAQ() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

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

  const faqs = [
    {
      question: 'How does the eligibility checker work?',
      answer: 'Our AI-powered eligibility checker analyzes your profile information such as age, income, occupation, location, and category against the criteria of 50,000+ government schemes. Within 2 minutes, it shows you all the schemes you are eligible for, along with detailed information about benefits and application processes.',
    },
    {
      question: 'Is SchemeSeva free to use?',
      answer: 'Yes, SchemeSeva is completely free for all citizens. We believe that accessing information about government welfare schemes should not cost anything. Our mission is to bridge the gap between citizens and government benefits.',
    },
    {
      question: 'How accurate are the scheme matches?',
      answer: 'Our matching algorithm has a 98% accuracy rate. We regularly update our database with the latest scheme information from official government sources. However, final eligibility is determined by the respective government authorities during the application process.',
    },
    {
      question: 'Can I apply directly through the platform?',
      answer: 'Yes, for most schemes you can start your application directly through SchemeSeva. We provide step-by-step guidance, document checklists, and direct links to official application portals. You can also track your application status in real-time.',
    },
    {
      question: 'What documents do I need?',
      answer: 'Required documents vary by scheme but commonly include: Aadhaar Card, Income Certificate, Caste Certificate (if applicable), Bank Account Details, and Residence Proof. Our platform provides a specific document checklist for each scheme you are eligible for.',
    },
    {
      question: 'Is my personal information secure?',
      answer: 'Absolutely. We use bank-level encryption to protect your data. Your information is never sold or shared with third parties. We only share necessary details with government portals when you choose to apply for a scheme.',
    },
    {
      question: 'How often is the scheme database updated?',
      answer: 'Our scheme database is updated daily with the latest information from official government sources. We also add new schemes as soon as they are announced and remove schemes that have been discontinued.',
    },
    {
      question: 'What if I face issues during application?',
      answer: 'Our dedicated support team is available 24/7 to help you. You can reach us through chat, email, or phone. We also have detailed guides and video tutorials for common application issues.',
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="section-padding bg-slate-50 overflow-hidden"
    >
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left - Image & Info */}
          <div
            className={`lg:sticky lg:top-32 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'
            }`}
          >
            <span className="inline-block px-4 py-1.5 bg-orange-100 text-orange-600 rounded-full text-sm font-medium mb-4">
              FAQ
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
              Frequently Asked <span className="text-gradient">Questions</span>
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              Got questions? We've got answers. If you can't find what you're looking for, feel free to contact our support team.
            </p>

            {/* Illustration */}
            <div className="relative bg-white rounded-3xl p-8 shadow-lg border border-orange-100">
              <div className="aspect-square bg-gradient-to-br from-orange-50 to-slate-50 rounded-2xl flex items-center justify-center">
                <div className="relative">
                  <div className="w-32 h-32 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center shadow-xl">
                    <HelpCircle className="w-16 h-16 text-white" />
                  </div>
                  {/* Floating Question Marks */}
                  <div className="absolute -top-4 -right-4 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-2xl animate-float">
                    ?
                  </div>
                  <div className="absolute -bottom-2 -left-6 w-8 h-8 bg-orange-200 rounded-full shadow flex items-center justify-center text-lg animate-float" style={{ animationDelay: '0.5s' }}>
                    ?
                  </div>
                  <div className="absolute top-1/2 -right-8 w-6 h-6 bg-blue-200 rounded-full shadow flex items-center justify-center text-sm animate-float" style={{ animationDelay: '1s' }}>
                    ?
                  </div>
                </div>
              </div>
            </div>

            {/* Contact CTA */}
            <div className="mt-8 p-6 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl text-white">
              <h3 className="font-display font-bold text-xl mb-2">
                Still have questions?
              </h3>
              <p className="text-orange-100 mb-4">
                Our support team is here to help you 24/7.
              </p>
              <button className="px-6 py-2.5 bg-white text-orange-600 rounded-lg font-medium hover:bg-orange-50 transition-colors">
                Contact Support
              </button>
            </div>
          </div>

          {/* Right - Accordion */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl border border-slate-200 overflow-hidden transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'
                } ${openIndex === index ? 'shadow-lg border-orange-200' : 'hover:border-orange-200'}`}
                style={{ transitionDelay: `${300 + index * 100}ms` }}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="font-display font-semibold text-slate-900 pr-4">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                      openIndex === index
                        ? 'bg-orange-500 text-white rotate-180'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index ? 'max-h-96' : 'max-h-0'
                  }`}
                >
                  <div className="px-5 pb-5 text-slate-600 leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
