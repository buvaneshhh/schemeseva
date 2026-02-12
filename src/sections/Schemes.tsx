import { useEffect, useRef, useState } from 'react';
import { Search, Filter, ArrowRight, Users, TrendingUp, CheckCircle } from 'lucide-react';
import { schemes } from '@/data/schemes';
import type { Scheme } from '@/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { toast } from 'sonner';

export function Schemes() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const categories = [
    { id: 'all', label: 'All Schemes' },
    { id: 'education', label: 'Education' },
    { id: 'healthcare', label: 'Healthcare' },
    { id: 'agriculture', label: 'Agriculture' },
    { id: 'housing', label: 'Housing' },
    { id: 'business', label: 'Business' },
    { id: 'social', label: 'Social' },
  ];

  const filteredSchemes = schemes.filter((scheme) => {
    const matchesCategory = activeFilter === 'all' || scheme.category === activeFilter;
    const matchesSearch = scheme.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         scheme.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleApply = (scheme: Scheme) => {
    toast.success(`Application started for ${scheme.name}`, {
      description: 'Redirecting to application form...',
    });
    setSelectedScheme(null);
  };

  return (
    <section
      id="schemes"
      ref={sectionRef}
      className="section-padding bg-white overflow-hidden"
    >
      <div className="container-custom">
        {/* Header */}
        <div
          className={`text-center max-w-2xl mx-auto mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="inline-block px-4 py-1.5 bg-orange-100 text-orange-600 rounded-full text-sm font-medium mb-4">
            Government Schemes
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Explore Available <span className="text-gradient">Schemes</span>
          </h2>
          <p className="text-lg text-slate-600">
            Browse through various government welfare schemes across different categories.
          </p>
        </div>

        {/* Search & Filter */}
        <div
          className={`flex flex-col sm:flex-row gap-4 mb-10 transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search schemes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
            />
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-hide">
            <Filter className="w-5 h-5 text-slate-400 flex-shrink-0" />
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveFilter(cat.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                  activeFilter === cat.id
                    ? 'bg-orange-500 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-orange-50 hover:text-orange-500'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Schemes Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSchemes.map((scheme, index) => (
            <div
              key={scheme.id}
              className={`group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${400 + index * 100}ms` }}
              onClick={() => setSelectedScheme(scheme)}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={scheme.image}
                  alt={scheme.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-block px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-orange-600 capitalize">
                    {scheme.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-display font-bold text-lg text-slate-900 mb-2 group-hover:text-orange-500 transition-colors">
                  {scheme.name}
                </h3>
                <p className="text-sm text-slate-600 line-clamp-2 mb-4">
                  {scheme.description}
                </p>

                {/* Stats */}
                <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{(scheme.stats.totalBeneficiaries / 1000000).toFixed(0)}M+</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <TrendingUp className="w-4 h-4" />
                    <span>{scheme.stats.successRate}% Success</span>
                  </div>
                </div>

                {/* CTA */}
                <button className="w-full flex items-center justify-center gap-2 py-2.5 bg-orange-50 text-orange-600 rounded-lg font-medium group-hover:bg-orange-500 group-hover:text-white transition-all duration-300">
                  View Details
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredSchemes.length === 0 && (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-10 h-10 text-slate-400" />
            </div>
            <h3 className="font-display font-bold text-xl text-slate-900 mb-2">
              No schemes found
            </h3>
            <p className="text-slate-600">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}
      </div>

      {/* Scheme Detail Dialog */}
      <Dialog open={!!selectedScheme} onOpenChange={() => setSelectedScheme(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedScheme && (
            <>
              <DialogHeader>
                <div className="relative h-48 -mx-6 -mt-6 mb-4 overflow-hidden rounded-t-lg">
                  <img
                    src={selectedScheme.image}
                    alt={selectedScheme.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-6">
                    <span className="inline-block px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-orange-600 capitalize">
                      {selectedScheme.category}
                    </span>
                  </div>
                </div>
                <DialogTitle className="font-display text-2xl text-slate-900">
                  {selectedScheme.name}
                </DialogTitle>
                <DialogDescription className="text-slate-600">
                  {selectedScheme.description}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6 mt-4">
                {/* Benefits */}
                <div>
                  <h4 className="font-display font-semibold text-slate-900 mb-3 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    Benefits
                  </h4>
                  <ul className="space-y-2">
                    {selectedScheme.benefits.map((benefit: string, i: number) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                        <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Documents Required */}
                <div>
                  <h4 className="font-display font-semibold text-slate-900 mb-3">
                    Documents Required
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedScheme.documents.map((doc, i) => (
                      <span
                        key={i}
                        className="px-3 py-1.5 bg-slate-100 text-slate-700 rounded-lg text-sm"
                      >
                        {doc}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Application Process */}
                <div>
                  <h4 className="font-display font-semibold text-slate-900 mb-3">
                    Application Process
                  </h4>
                  <div className="space-y-3">
                    {selectedScheme.applicationProcess.map((step: string, i: number) => (
                      <div key={i} className="flex items-start gap-3">
                        <span className="w-6 h-6 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                          {i + 1}
                        </span>
                        <span className="text-sm text-slate-600">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stats */}
                <div className="flex items-center gap-6 p-4 bg-slate-50 rounded-xl">
                  <div>
                    <div className="text-2xl font-bold text-slate-900">
                      {(selectedScheme.stats.totalBeneficiaries / 1000000).toFixed(0)}M+
                    </div>
                    <div className="text-sm text-slate-500">Beneficiaries</div>
                  </div>
                  <div className="w-px h-12 bg-slate-200" />
                  <div>
                    <div className="text-2xl font-bold text-slate-900">
                      {selectedScheme.stats.successRate}%
                    </div>
                    <div className="text-sm text-slate-500">Success Rate</div>
                  </div>
                </div>

                {/* Apply Button */}
                <button
                  onClick={() => handleApply(selectedScheme)}
                  className="w-full btn-primary flex items-center justify-center gap-2"
                >
                  Apply Now
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
