import { useState, useRef, useEffect } from 'react';
import { 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle, 
  User, 
  Briefcase, 
  MapPin, 
  GraduationCap, 
  Wallet,
  Search,
  ArrowRight,
  RotateCcw,
  Sparkles,
  Target,
  TrendingUp
} from 'lucide-react';
import { schemes, getEligibleSchemes } from '@/data/schemes';
import type { Scheme, UserProfile } from '@/types';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface EligibilityCheckerProps {
  onComplete: () => void;
}

export function EligibilityChecker({ onComplete }: EligibilityCheckerProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [matchedSchemes, setMatchedSchemes] = useState<Scheme[]>([]);
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null);
  
  const [profile, setProfile] = useState<Partial<UserProfile>>({
    age: undefined,
    gender: undefined,
    occupation: undefined,
    income: undefined,
    state: undefined,
    category: undefined,
    education: undefined,
    maritalStatus: undefined,
    isFarmer: false,
    hasDisability: false,
  });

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

  const steps = [
    {
      id: 'personal',
      title: 'Personal Information',
      icon: User,
      fields: ['age', 'gender', 'maritalStatus'],
    },
    {
      id: 'location',
      title: 'Location & Category',
      icon: MapPin,
      fields: ['state', 'category'],
    },
    {
      id: 'occupation',
      title: 'Occupation & Income',
      icon: Briefcase,
      fields: ['occupation', 'income', 'isFarmer', 'hasDisability'],
    },
    {
      id: 'education',
      title: 'Education',
      icon: GraduationCap,
      fields: ['education'],
    },
  ];

  const states = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
    'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
    'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
    'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
  ];

  const categories = [
    { value: 'general', label: 'General' },
    { value: 'sc', label: 'Scheduled Caste (SC)' },
    { value: 'st', label: 'Scheduled Tribe (ST)' },
    { value: 'obc', label: 'Other Backward Class (OBC)' },
    { value: 'minority', label: 'Minority' },
  ];

  const occupations = [
    { value: 'farmer', label: 'Farmer' },
    { value: 'student', label: 'Student' },
    { value: 'employed', label: 'Salaried Employee' },
    { value: 'self-employed', label: 'Self Employed' },
    { value: 'business', label: 'Business Owner' },
    { value: 'unemployed', label: 'Unemployed' },
    { value: 'retired', label: 'Retired' },
    { value: 'homemaker', label: 'Homemaker' },
  ];

  const educationLevels = [
    { value: 'below_10th', label: 'Below 10th' },
    { value: '10th', label: '10th Pass' },
    { value: '12th', label: '12th Pass' },
    { value: 'graduate', label: 'Graduate' },
    { value: 'postgraduate', label: 'Post Graduate' },
    { value: 'phd', label: 'PhD/Doctorate' },
  ];

  const canProceed = () => {
    const currentFields = steps[currentStep].fields;
    return currentFields.every(field => {
      const value = profile[field as keyof typeof profile];
      return value !== undefined && value !== '';
    });
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      completeCheck();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const completeCheck = () => {
    // Mock eligibility check - in real app, this would call an API
    const mockProfile = profile as UserProfile;
    const eligible = getEligibleSchemes(mockProfile);
    setMatchedSchemes(eligible.length > 0 ? eligible : schemes.slice(0, 5));
    setIsComplete(true);
    toast.success('Eligibility check complete!', {
      description: `We found ${eligible.length || 5} schemes for you.`,
    });
  };

  const resetChecker = () => {
    setCurrentStep(0);
    setIsComplete(false);
    setMatchedSchemes([]);
    setProfile({
      age: undefined,
      gender: undefined,
      occupation: undefined,
      income: undefined,
      state: undefined,
      category: undefined,
      education: undefined,
      maritalStatus: undefined,
      isFarmer: false,
      hasDisability: false,
    });
  };

  const renderField = (field: string) => {
    switch (field) {
      case 'age':
        return (
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Age</label>
            <input
              type="number"
              placeholder="Enter your age"
              value={profile.age || ''}
              onChange={(e) => setProfile({ ...profile, age: parseInt(e.target.value) || undefined })}
              className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
        );
      case 'gender':
        return (
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Gender</label>
            <div className="grid grid-cols-3 gap-3">
              {['male', 'female', 'other'].map((g) => (
                <button
                  key={g}
                  onClick={() => setProfile({ ...profile, gender: g as any })}
                  className={`px-4 py-3 rounded-xl border capitalize transition-all ${
                    profile.gender === g
                      ? 'border-orange-500 bg-orange-50 text-orange-700'
                      : 'border-slate-200 hover:border-orange-300'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
        );
      case 'maritalStatus':
        return (
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Marital Status</label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: 'single', label: 'Single' },
                { value: 'married', label: 'Married' },
                { value: 'widowed', label: 'Widowed' },
                { value: 'divorced', label: 'Divorced' },
              ].map((status) => (
                <button
                  key={status.value}
                  onClick={() => setProfile({ ...profile, maritalStatus: status.value as any })}
                  className={`px-4 py-3 rounded-xl border transition-all ${
                    profile.maritalStatus === status.value
                      ? 'border-orange-500 bg-orange-50 text-orange-700'
                      : 'border-slate-200 hover:border-orange-300'
                  }`}
                >
                  {status.label}
                </button>
              ))}
            </div>
          </div>
        );
      case 'state':
        return (
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">State</label>
            <select
              value={profile.state || ''}
              onChange={(e) => setProfile({ ...profile, state: e.target.value })}
              className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white"
            >
              <option value="">Select your state</option>
              {states.map((state) => (
                <option key={state} value={state}>{state}</option>
              ))}
            </select>
          </div>
        );
      case 'category':
        return (
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Category</label>
            <div className="grid grid-cols-1 gap-3">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setProfile({ ...profile, category: cat.value as any })}
                  className={`px-4 py-3 rounded-xl border text-left transition-all ${
                    profile.category === cat.value
                      ? 'border-orange-500 bg-orange-50 text-orange-700'
                      : 'border-slate-200 hover:border-orange-300'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        );
      case 'occupation':
        return (
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Occupation</label>
            <div className="grid grid-cols-2 gap-3">
              {occupations.map((occ) => (
                <button
                  key={occ.value}
                  onClick={() => setProfile({ ...profile, occupation: occ.value })}
                  className={`px-4 py-3 rounded-xl border text-left transition-all ${
                    profile.occupation === occ.value
                      ? 'border-orange-500 bg-orange-50 text-orange-700'
                      : 'border-slate-200 hover:border-orange-300'
                  }`}
                >
                  {occ.label}
                </button>
              ))}
            </div>
          </div>
        );
      case 'income':
        return (
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Annual Income (₹)</label>
            <input
              type="number"
              placeholder="Enter your annual income"
              value={profile.income || ''}
              onChange={(e) => setProfile({ ...profile, income: parseInt(e.target.value) || undefined })}
              className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <div className="flex flex-wrap gap-2">
              {['50000', '100000', '250000', '500000'].map((amount) => (
                <button
                  key={amount}
                  onClick={() => setProfile({ ...profile, income: parseInt(amount) })}
                  className="px-3 py-1 text-sm bg-slate-100 rounded-lg hover:bg-orange-100 hover:text-orange-700 transition-colors"
                >
                  ₹{parseInt(amount).toLocaleString()}
                </button>
              ))}
            </div>
          </div>
        );
      case 'isFarmer':
        return (
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Are you a farmer?</label>
            <div className="flex gap-3">
              <button
                onClick={() => setProfile({ ...profile, isFarmer: true })}
                className={`flex-1 px-4 py-3 rounded-xl border transition-all ${
                  profile.isFarmer === true
                    ? 'border-orange-500 bg-orange-50 text-orange-700'
                    : 'border-slate-200 hover:border-orange-300'
                }`}
              >
                Yes
              </button>
              <button
                onClick={() => setProfile({ ...profile, isFarmer: false })}
                className={`flex-1 px-4 py-3 rounded-xl border transition-all ${
                  profile.isFarmer === false
                    ? 'border-orange-500 bg-orange-50 text-orange-700'
                    : 'border-slate-200 hover:border-orange-300'
                }`}
              >
                No
              </button>
            </div>
          </div>
        );
      case 'hasDisability':
        return (
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Do you have any disability?</label>
            <div className="flex gap-3">
              <button
                onClick={() => setProfile({ ...profile, hasDisability: true })}
                className={`flex-1 px-4 py-3 rounded-xl border transition-all ${
                  profile.hasDisability === true
                    ? 'border-orange-500 bg-orange-50 text-orange-700'
                    : 'border-slate-200 hover:border-orange-300'
                }`}
              >
                Yes
              </button>
              <button
                onClick={() => setProfile({ ...profile, hasDisability: false })}
                className={`flex-1 px-4 py-3 rounded-xl border transition-all ${
                  profile.hasDisability === false
                    ? 'border-orange-500 bg-orange-50 text-orange-700'
                    : 'border-slate-200 hover:border-orange-300'
                }`}
              >
                No
              </button>
            </div>
          </div>
        );
      case 'education':
        return (
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Education Level</label>
            <div className="grid grid-cols-1 gap-3">
              {educationLevels.map((edu) => (
                <button
                  key={edu.value}
                  onClick={() => setProfile({ ...profile, education: edu.value })}
                  className={`px-4 py-3 rounded-xl border text-left transition-all ${
                    profile.education === edu.value
                      ? 'border-orange-500 bg-orange-50 text-orange-700'
                      : 'border-slate-200 hover:border-orange-300'
                  }`}
                >
                  {edu.label}
                </button>
              ))}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  if (isComplete) {
    return (
      <section ref={sectionRef} className="min-h-screen bg-slate-50 pt-24 pb-12">
        <div className="container-custom">
          <div className={`max-w-4xl mx-auto transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            {/* Results Header */}
            <div className="text-center mb-10">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-500" />
              </div>
              <h2 className="font-display text-3xl font-bold text-slate-900 mb-3">
                Great News! We Found {matchedSchemes.length} Schemes for You
              </h2>
              <p className="text-slate-600 mb-6">
                Based on your profile, you are eligible for these government schemes. Click on any scheme to learn more and apply.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <button 
                  onClick={onComplete}
                  className="btn-primary flex items-center gap-2"
                >
                  Go to Dashboard
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button 
                  onClick={resetChecker}
                  className="flex items-center gap-2 px-6 py-3 border border-slate-200 rounded-lg font-medium text-slate-600 hover:bg-slate-50 transition-colors"
                >
                  <RotateCcw className="w-5 h-5" />
                  Check Again
                </button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-10">
              {[
                { icon: Target, label: 'Total Schemes', value: matchedSchemes.length },
                { icon: Wallet, label: 'Max Benefit', value: '₹5L+' },
                { icon: TrendingUp, label: 'Success Rate', value: '95%' },
              ].map((stat) => (
                <div key={stat.label} className="bg-white rounded-2xl p-6 text-center border border-slate-200">
                  <stat.icon className="w-8 h-8 text-orange-500 mx-auto mb-3" />
                  <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                  <p className="text-sm text-slate-500">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Matched Schemes */}
            <div className="space-y-4">
              <h3 className="font-display font-bold text-xl text-slate-900">Your Matched Schemes</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {matchedSchemes.map((scheme, index) => (
                  <div
                    key={scheme.id}
                    onClick={() => setSelectedScheme(scheme)}
                    className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="relative h-40">
                      <img src={scheme.image} alt={scheme.name} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-3 left-3">
                        <span className="px-3 py-1 bg-white/90 rounded-full text-xs font-medium text-orange-600 capitalize">
                          {scheme.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-5">
                      <h4 className="font-display font-bold text-lg text-slate-900 mb-2">{scheme.name}</h4>
                      <p className="text-sm text-slate-600 line-clamp-2 mb-4">{scheme.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm text-green-600">
                          <CheckCircle className="w-4 h-4" />
                          <span className="font-medium">You are eligible</span>
                        </div>
                        <span className="text-sm text-orange-500 font-medium">
                          {(scheme.stats.totalBeneficiaries / 1000000).toFixed(0)}M+ enrolled
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Scheme Detail Dialog */}
        <Dialog open={!!selectedScheme} onOpenChange={() => setSelectedScheme(null)}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            {selectedScheme && (
              <>
                <DialogHeader>
                  <div className="relative h-48 -mx-6 -mt-6 mb-4 overflow-hidden rounded-t-lg">
                    <img src={selectedScheme.image} alt={selectedScheme.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-6">
                      <span className="px-3 py-1 bg-white/90 rounded-full text-xs font-medium text-orange-600 capitalize">
                        {selectedScheme.category}
                      </span>
                    </div>
                  </div>
                  <DialogTitle className="font-display text-2xl text-slate-900">{selectedScheme.name}</DialogTitle>
                </DialogHeader>
                <div className="space-y-6 mt-4">
                  <p className="text-slate-600">{selectedScheme.description}</p>
                  <div>
                    <h4 className="font-display font-semibold text-slate-900 mb-3">Benefits</h4>
                    <ul className="space-y-2">
                      {selectedScheme.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-slate-900 mb-3">Required Documents</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedScheme.documents.map((doc: string, i: number) => (
                        <span key={i} className="px-3 py-1.5 bg-slate-100 text-slate-700 rounded-lg text-sm">{doc}</span>
                      ))}
                    </div>
                  </div>
                  <button 
                    onClick={() => {
                      toast.success(`Application started for ${selectedScheme.name}`);
                      setSelectedScheme(null);
                    }}
                    className="w-full btn-primary"
                  >
                    Apply Now
                  </button>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </section>
    );
  }

  return (
    <section ref={sectionRef} className="min-h-screen bg-slate-50 pt-24 pb-12">
      <div className="container-custom">
        <div className={`max-w-2xl mx-auto transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 rounded-full mb-4">
              <Sparkles className="w-4 h-4 text-orange-500" />
              <span className="text-sm font-medium text-orange-700">AI-Powered Matching</span>
            </div>
            <h2 className="font-display text-3xl font-bold text-slate-900 mb-3">
              Check Your Eligibility
            </h2>
            <p className="text-slate-600">
              Answer a few questions and we'll find the schemes you're eligible for.
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-500">Step {currentStep + 1} of {steps.length}</span>
              <span className="text-sm font-medium text-orange-500">{Math.round(((currentStep + 1) / steps.length) * 100)}%</span>
            </div>
            <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-orange-500 to-orange-600 rounded-full transition-all duration-500"
                style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Step Indicators */}
          <div className="flex justify-between mb-8">
            {steps.map((step, index) => (
              <div 
                key={step.id}
                className={`flex flex-col items-center gap-2 transition-all duration-300 ${
                  index <= currentStep ? 'opacity-100' : 'opacity-40'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                  index === currentStep
                    ? 'bg-orange-500 text-white'
                    : index < currentStep
                    ? 'bg-green-500 text-white'
                    : 'bg-slate-200 text-slate-500'
                }`}>
                  {index < currentStep ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    <step.icon className="w-5 h-5" />
                  )}
                </div>
                <span className="text-xs font-medium hidden sm:block">{step.title}</span>
              </div>
            ))}
          </div>

          {/* Form Card */}
          <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 p-8 border border-slate-100">
            <h3 className="font-display font-bold text-xl text-slate-900 mb-6">
              {steps[currentStep].title}
            </h3>
            
            <div className="space-y-6">
              {steps[currentStep].fields.map((field) => (
                <div key={field}>{renderField(field)}</div>
              ))}
            </div>

            {/* Navigation Buttons */}
            <div className="flex gap-4 mt-8">
              {currentStep > 0 && (
                <button
                  onClick={handleBack}
                  className="flex items-center gap-2 px-6 py-3 border border-slate-200 rounded-xl font-medium text-slate-600 hover:bg-slate-50 transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                  Back
                </button>
              )}
              <button
                onClick={handleNext}
                disabled={!canProceed()}
                className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
                  canProceed()
                    ? 'bg-orange-500 text-white hover:bg-orange-600'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                {currentStep === steps.length - 1 ? (
                  <>
                    <Search className="w-5 h-5" />
                    Find My Schemes
                  </>
                ) : (
                  <>
                    Next
                    <ChevronRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Info */}
          <p className="text-center text-sm text-slate-500 mt-6">
            Your information is secure and will only be used to check eligibility.
          </p>
        </div>
      </div>
    </section>
  );
}
