import { useEffect, useRef, useState } from 'react';
import { 
  LayoutDashboard, 
  FileText, 
  CheckCircle, 
  Clock, 
  TrendingUp, 
  Bell, 
  Search,
  Filter,
  ChevronRight,
  User,
  Wallet,
  Award,
  AlertCircle,
  Download,
  Eye,
  MoreHorizontal
} from 'lucide-react';
import { mockUser, getEligibleSchemes, getUserApplications, getUserNotifications, schemes } from '@/data/schemes';
import type { Scheme, SchemeApplication } from '@/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { toast } from 'sonner';

export function Dashboard() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'schemes' | 'applications' | 'notifications'>('overview');
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null);
  const [selectedApplication, setSelectedApplication] = useState<SchemeApplication | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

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

  const eligibleSchemes = getEligibleSchemes(mockUser);
  const applications = getUserApplications(mockUser.id);
  const notifications = getUserNotifications(mockUser.id);

  const stats = {
    eligibleSchemes: eligibleSchemes.length,
    appliedSchemes: applications.length,
    approvedApplications: applications.filter(a => a.status === 'approved').length,
    pendingApplications: applications.filter(a => ['submitted', 'under_review'].includes(a.status)).length,
    totalBenefits: applications.reduce((sum, a) => sum + (a.disbursedAmount || 0), 0),
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
      case 'disbursed':
        return 'bg-green-100 text-green-700';
      case 'under_review':
        return 'bg-yellow-100 text-yellow-700';
      case 'submitted':
        return 'bg-blue-100 text-blue-700';
      case 'rejected':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
      case 'disbursed':
        return <CheckCircle className="w-4 h-4" />;
      case 'under_review':
        return <Clock className="w-4 h-4" />;
      case 'submitted':
        return <FileText className="w-4 h-4" />;
      case 'rejected':
        return <AlertCircle className="w-4 h-4" />;
      default:
        return <MoreHorizontal className="w-4 h-4" />;
    }
  };

  const filteredSchemes = eligibleSchemes.filter(scheme =>
    scheme.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    scheme.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section ref={sectionRef} className="min-h-screen bg-slate-50 pt-24 pb-12">
      <div className="container-custom">
        {/* Header */}
        <div className={`flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div>
            <h1 className="font-display text-3xl font-bold text-slate-900">
              Welcome back, {mockUser.name.split(' ')[0]}!
            </h1>
            <p className="text-slate-600 mt-1">
              Here's what's happening with your schemes today.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setActiveTab('notifications')}
              className="relative p-3 bg-white rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow"
            >
              <Bell className="w-5 h-5 text-slate-600" />
              {notifications.filter(n => !n.read).length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {notifications.filter(n => !n.read).length}
                </span>
              )}
            </button>
            <div className="flex items-center gap-3 p-2 bg-white rounded-xl shadow-sm border border-slate-200">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-medium text-slate-900">{mockUser.name}</p>
                <p className="text-xs text-slate-500">{mockUser.state}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className={`flex flex-wrap gap-2 mb-8 transition-all duration-700 delay-100 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {[
            { id: 'overview', label: 'Overview', icon: LayoutDashboard },
            { id: 'schemes', label: 'Eligible Schemes', icon: Search },
            { id: 'applications', label: 'My Applications', icon: FileText },
            { id: 'notifications', label: 'Notifications', icon: Bell },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/25'
                  : 'bg-white text-slate-600 hover:bg-orange-50 hover:text-orange-500 border border-slate-200'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-fade-in">
            {/* Stats Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                { label: 'Eligible Schemes', value: stats.eligibleSchemes, icon: Search, color: 'blue' },
                { label: 'Applied', value: stats.appliedSchemes, icon: FileText, color: 'purple' },
                { label: 'Approved', value: stats.approvedApplications, icon: CheckCircle, color: 'green' },
                { label: 'Pending', value: stats.pendingApplications, icon: Clock, color: 'yellow' },
                { label: 'Total Benefits', value: `₹${stats.totalBenefits.toLocaleString()}`, icon: Wallet, color: 'orange' },
              ].map((stat, index) => (
                <div
                  key={stat.label}
                  className="bg-white rounded-2xl p-5 border border-slate-200 hover:shadow-lg transition-shadow"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`w-12 h-12 bg-${stat.color}-100 rounded-xl flex items-center justify-center mb-4`}>
                    <stat.icon className={`w-6 h-6 text-${stat.color}-500`} />
                  </div>
                  <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                  <p className="text-sm text-slate-500">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Recent Activity & Quick Actions */}
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Recent Applications */}
              <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                  <h3 className="font-display font-bold text-lg text-slate-900">Recent Applications</h3>
                  <button 
                    onClick={() => setActiveTab('applications')}
                    className="text-sm text-orange-500 hover:text-orange-600 font-medium"
                  >
                    View All
                  </button>
                </div>
                <div className="divide-y divide-slate-100">
                  {applications.slice(0, 3).map((app) => {
                    const scheme = schemes.find(s => s.id === app.schemeId);
                    return (
                      <div key={app.id} className="p-4 hover:bg-slate-50 transition-colors">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                              <Award className="w-6 h-6 text-orange-500" />
                            </div>
                            <div>
                              <p className="font-medium text-slate-900">{scheme?.name}</p>
                              <p className="text-sm text-slate-500">Applied on {new Date(app.appliedDate).toLocaleDateString()}</p>
                            </div>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getStatusColor(app.status)}`}>
                            {getStatusIcon(app.status)}
                            {app.status.replace('_', ' ').toUpperCase()}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <h3 className="font-display font-bold text-lg text-slate-900 mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  {[
                    { label: 'Check New Schemes', icon: Search, action: () => setActiveTab('schemes') },
                    { label: 'Upload Documents', icon: FileText, action: () => toast.info('Document upload coming soon!') },
                    { label: 'Track Application', icon: TrendingUp, action: () => setActiveTab('applications') },
                    { label: 'Download Certificates', icon: Download, action: () => toast.info('Download feature coming soon!') },
                  ].map((action) => (
                    <button
                      key={action.label}
                      onClick={action.action}
                      className="w-full flex items-center gap-3 p-4 bg-slate-50 rounded-xl hover:bg-orange-50 transition-colors group"
                    >
                      <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
                        <action.icon className="w-5 h-5 text-orange-500" />
                      </div>
                      <span className="font-medium text-slate-700 group-hover:text-orange-600">{action.label}</span>
                      <ChevronRight className="w-5 h-5 text-slate-400 ml-auto group-hover:text-orange-500 group-hover:translate-x-1 transition-all" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Recommended Schemes */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-display font-bold text-lg text-slate-900">Recommended for You</h3>
                <button 
                  onClick={() => setActiveTab('schemes')}
                  className="text-sm text-orange-500 hover:text-orange-600 font-medium"
                >
                  View All Schemes
                </button>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {eligibleSchemes.slice(0, 3).map((scheme) => (
                  <div 
                    key={scheme.id} 
                    onClick={() => setSelectedScheme(scheme)}
                    className="p-4 border border-slate-200 rounded-xl hover:border-orange-300 hover:shadow-md transition-all cursor-pointer"
                  >
                    <div className="flex items-start gap-3">
                      <img src={scheme.image} alt={scheme.name} className="w-16 h-16 rounded-lg object-cover" />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-slate-900 truncate">{scheme.name}</p>
                        <p className="text-sm text-slate-500 capitalize">{scheme.category}</p>
                        <p className="text-sm text-orange-500 font-medium mt-1">
                          {(scheme.stats.totalBeneficiaries / 1000000).toFixed(0)}M+ beneficiaries
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Eligible Schemes Tab */}
        {activeTab === 'schemes' && (
          <div className="space-y-6 animate-fade-in">
            {/* Search & Filter */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search eligible schemes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <button className="flex items-center gap-2 px-5 py-3 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
                <Filter className="w-5 h-5 text-slate-600" />
                <span className="text-slate-600">Filter</span>
              </button>
            </div>

            {/* Schemes Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSchemes.map((scheme) => (
                <div
                  key={scheme.id}
                  onClick={() => setSelectedScheme(scheme)}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer"
                >
                  <div className="relative h-48">
                    <img src={scheme.image} alt={scheme.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <span className="px-3 py-1 bg-white/90 rounded-full text-xs font-medium text-orange-600 capitalize">
                        {scheme.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display font-bold text-lg text-slate-900 mb-2">{scheme.name}</h3>
                    <p className="text-sm text-slate-600 line-clamp-2 mb-4">{scheme.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm text-slate-500">
                        <span className="flex items-center gap-1">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          You are eligible
                        </span>
                      </div>
                      <button className="p-2 bg-orange-100 rounded-lg text-orange-500 hover:bg-orange-500 hover:text-white transition-colors">
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredSchemes.length === 0 && (
              <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
                <Search className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <h3 className="font-display font-bold text-xl text-slate-900 mb-2">No schemes found</h3>
                <p className="text-slate-600">Try adjusting your search criteria</p>
              </div>
            )}
          </div>
        )}

        {/* Applications Tab */}
        {activeTab === 'applications' && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
              <div className="p-6 border-b border-slate-100">
                <h3 className="font-display font-bold text-lg text-slate-900">All Applications</h3>
              </div>
              <div className="divide-y divide-slate-100">
                {applications.map((app) => {
                  const scheme = schemes.find(s => s.id === app.schemeId);
                  return (
                    <div 
                      key={app.id} 
                      onClick={() => setSelectedApplication(app)}
                      className="p-6 hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <img src={scheme?.image} alt={scheme?.name} className="w-16 h-16 rounded-xl object-cover" />
                          <div>
                            <p className="font-display font-bold text-slate-900">{scheme?.name}</p>
                            <p className="text-sm text-slate-500">Applied: {new Date(app.appliedDate).toLocaleDateString()}</p>
                            {app.expectedAmount && (
                              <p className="text-sm text-orange-500 font-medium">
                                Expected: ₹{app.expectedAmount.toLocaleString()}
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className={`px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 ${getStatusColor(app.status)}`}>
                            {getStatusIcon(app.status)}
                            {app.status.replace('_', ' ').toUpperCase()}
                          </span>
                          <button className="p-2 hover:bg-slate-200 rounded-lg transition-colors">
                            <Eye className="w-5 h-5 text-slate-400" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Notifications Tab */}
        {activeTab === 'notifications' && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h3 className="font-display font-bold text-lg text-slate-900">Notifications</h3>
                <button 
                  onClick={() => toast.success('All notifications marked as read')}
                  className="text-sm text-orange-500 hover:text-orange-600 font-medium"
                >
                  Mark All Read
                </button>
              </div>
              <div className="divide-y divide-slate-100">
                {notifications.map((notification) => (
                  <div 
                    key={notification.id} 
                    className={`p-6 hover:bg-slate-50 transition-colors ${!notification.read ? 'bg-orange-50/50' : ''}`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                        notification.type === 'success' ? 'bg-green-100' :
                        notification.type === 'warning' ? 'bg-yellow-100' :
                        notification.type === 'error' ? 'bg-red-100' : 'bg-blue-100'
                      }`}>
                        <Bell className={`w-5 h-5 ${
                          notification.type === 'success' ? 'text-green-500' :
                          notification.type === 'warning' ? 'text-yellow-500' :
                          notification.type === 'error' ? 'text-red-500' : 'text-blue-500'
                        }`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-medium text-slate-900">{notification.title}</p>
                          {!notification.read && (
                            <span className="w-2 h-2 bg-orange-500 rounded-full" />
                          )}
                        </div>
                        <p className="text-sm text-slate-600 mb-2">{notification.message}</p>
                        <p className="text-xs text-slate-400">
                          {new Date(notification.createdAt).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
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
                    {selectedScheme.documents.map((doc, i) => (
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

      {/* Application Detail Dialog */}
      <Dialog open={!!selectedApplication} onOpenChange={() => setSelectedApplication(null)}>
        <DialogContent className="max-w-lg">
          {selectedApplication && (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-xl text-slate-900">Application Details</DialogTitle>
              </DialogHeader>
              <div className="mt-4 space-y-4">
                {(() => {
                  const scheme = schemes.find(s => s.id === selectedApplication.schemeId);
                  return (
                    <>
                      <div className="flex items-center gap-4">
                        <img src={scheme?.image} alt={scheme?.name} className="w-20 h-20 rounded-xl object-cover" />
                        <div>
                          <p className="font-display font-bold text-slate-900">{scheme?.name}</p>
                          <p className="text-sm text-slate-500 capitalize">{scheme?.category}</p>
                        </div>
                      </div>
                      <div className="p-4 bg-slate-50 rounded-xl space-y-3">
                        <div className="flex justify-between">
                          <span className="text-sm text-slate-500">Status</span>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedApplication.status)}`}>
                            {selectedApplication.status.replace('_', ' ').toUpperCase()}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-slate-500">Applied Date</span>
                          <span className="text-sm text-slate-900">{new Date(selectedApplication.appliedDate).toLocaleDateString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-slate-500">Last Updated</span>
                          <span className="text-sm text-slate-900">{new Date(selectedApplication.updatedDate).toLocaleDateString()}</span>
                        </div>
                        {selectedApplication.expectedAmount && (
                          <div className="flex justify-between">
                            <span className="text-sm text-slate-500">Expected Amount</span>
                            <span className="text-sm text-slate-900">₹{selectedApplication.expectedAmount.toLocaleString()}</span>
                          </div>
                        )}
                        {selectedApplication.disbursedAmount && (
                          <div className="flex justify-between">
                            <span className="text-sm text-slate-500">Disbursed Amount</span>
                            <span className="text-sm font-medium text-green-600">₹{selectedApplication.disbursedAmount.toLocaleString()}</span>
                          </div>
                        )}
                      </div>
                      {selectedApplication.remarks && (
                        <div className="p-4 bg-blue-50 rounded-xl">
                          <p className="text-sm text-blue-800">{selectedApplication.remarks}</p>
                        </div>
                      )}
                      <div>
                        <h4 className="font-medium text-slate-900 mb-2">Uploaded Documents</h4>
                        <div className="space-y-2">
                          {selectedApplication.documents.map((doc) => (
                            <div key={doc.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                              <div className="flex items-center gap-2">
                                <FileText className="w-4 h-4 text-slate-400" />
                                <span className="text-sm text-slate-700">{doc.name}</span>
                              </div>
                              <span className={`text-xs px-2 py-1 rounded-full ${doc.verified ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                {doc.verified ? 'Verified' : 'Pending'}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  );
                })()}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
