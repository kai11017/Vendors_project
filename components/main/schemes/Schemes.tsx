'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Search, 
  ExternalLink, 
  FileText, 
  CheckCircle, 
  Clock,
  DollarSign,
  Building,
  GraduationCap,
  Heart
} from 'lucide-react';

interface SchemesProps {
  userProfile: any;
}

export function Schemes({ userProfile }: SchemesProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [applications, setApplications] = useState([
    {
      id: '1',
      schemeName: 'PM SVANidhi',
      status: 'approved',
      appliedDate: '2024-01-15',
      amount: '₹10,000'
    },
    {
      id: '2',
      schemeName: 'Mudra Loan',
      status: 'pending',
      appliedDate: '2024-01-20',
      amount: '₹50,000'
    }
  ]);

  const schemes = [
    {
      id: '1',
      name: 'PM SVANidhi (स्वनिधि योजना)',
      category: 'loan',
      description: 'Street vendors को ₹10,000 तक का loan बिना guarantee के',
      maxAmount: '₹10,000',
      eligibility: ['Street vendor certificate', 'Aadhaar card', 'Bank account'],
      benefits: ['No collateral required', 'Low interest rates', 'Digital payment incentives'],
      applicationProcess: [
        'Visit nearest bank or apply online',
        'Submit required documents',
        'Get vendor certificate from local authority',
        'Complete KYC process',
        'Loan approval within 7 days'
      ],
      icon: DollarSign,
      color: 'bg-green-500',
      website: 'https://pmsvanidhi.mohua.gov.in/'
    },
    {
      id: '2',
      name: 'Mudra Yojana (मुद्रा योजना)',
      category: 'loan',
      description: 'Small business के लिए ₹10 लाख तक का loan',
      maxAmount: '₹10,00,000',
      eligibility: ['Business plan', 'Identity proof', 'Address proof', 'Bank statements'],
      benefits: ['Flexible repayment', 'Competitive interest rates', 'No processing fee'],
      applicationProcess: [
        'Prepare business plan',
        'Choose loan category (Shishu/Kishore/Tarun)',
        'Submit application to bank',
        'Document verification',
        'Loan disbursement'
      ],
      icon: Building,
      color: 'bg-blue-500',
      website: 'https://www.mudra.org.in/'
    },
    {
      id: '3',
      name: 'Skill Development Program',
      category: 'training',
      description: 'Free training और certification program',
      maxAmount: 'Free + ₹8,000 stipend',
      eligibility: ['Age 18-45', 'Basic education', 'Willingness to learn'],
      benefits: ['Free training', 'Certification', 'Job placement assistance', 'Monthly stipend'],
      applicationProcess: [
        'Find nearby training center',
        'Choose relevant course',
        'Complete enrollment',
        'Attend training sessions',
        'Get certified'
      ],
      icon: GraduationCap,
      color: 'bg-purple-500',
      website: 'https://www.nsdcindia.org/'
    },
    {
      id: '4',
      name: 'Ayushman Bharat (आयुष्मान भारत)',
      category: 'health',
      description: '₹5 लाख तक का free health insurance',
      maxAmount: '₹5,00,000',
      eligibility: ['SECC 2011 beneficiary', 'Income criteria', 'Family size'],
      benefits: ['Cashless treatment', 'Pre and post hospitalization', '1,400+ procedures covered'],
      applicationProcess: [
        'Check eligibility online',
        'Visit nearest hospital',
        'Get Ayushman card',
        'Avail treatment',
        'No payment required'
      ],
      icon: Heart,
      color: 'bg-red-500',
      website: 'https://pmjay.gov.in/'
    }
  ];

  const filteredSchemes = schemes.filter(scheme =>
    scheme.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    scheme.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-gray-800">Government Schemes</h1>
        <p className="text-gray-600">
          Discover and apply for government schemes designed for street vendors
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
        <Input
          placeholder="Search schemes by name or category..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      <Tabs defaultValue="browse" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="browse">Browse Schemes</TabsTrigger>
          <TabsTrigger value="applications">My Applications</TabsTrigger>
        </TabsList>

        <TabsContent value="browse" className="space-y-4">
          {/* Categories */}
          <div className="flex flex-wrap gap-2 mb-6">
            <Badge variant="outline" className="cursor-pointer hover:bg-blue-50">All</Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-green-50">Loans</Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-purple-50">Training</Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-red-50">Health</Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-yellow-50">Insurance</Badge>
          </div>

          {/* Schemes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredSchemes.map((scheme) => {
              const Icon = scheme.icon;
              return (
                <Card key={scheme.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${scheme.color}`}>
                          <Icon className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{scheme.name}</CardTitle>
                          <Badge variant="secondary" className="mt-1">
                            {scheme.category}
                          </Badge>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600">Max Amount</p>
                        <p className="font-bold">{scheme.maxAmount}</p>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <p className="text-gray-600">{scheme.description}</p>

                    {/* Benefits */}
                    <div>
                      <h4 className="font-semibold text-sm mb-2">Key Benefits:</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {scheme.benefits.slice(0, 3).map((benefit, index) => (
                          <li key={index} className="flex items-center gap-2">
                            <CheckCircle className="h-3 w-3 text-green-500" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Eligibility */}
                    <div>
                      <h4 className="font-semibold text-sm mb-2">Required Documents:</h4>
                      <div className="flex flex-wrap gap-1">
                        {scheme.eligibility.slice(0, 2).map((doc, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {doc}
                          </Badge>
                        ))}
                        {scheme.eligibility.length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{scheme.eligibility.length - 2} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 pt-2">
                      <Button className="flex-1">
                        Apply Now
                      </Button>
                      <Button variant="outline" size="icon">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Help Section */}
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-none">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white rounded-full">
                  <FileText className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Need Help with Applications?</h3>
                  <p className="text-gray-600 text-sm mt-1">
                    Our AI assistant can guide you through the application process step-by-step.
                  </p>
                </div>
                <Button variant="outline" className="ml-auto">
                  Get Help
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="applications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Your Applications</CardTitle>
              <CardDescription>
                Track the status of your scheme applications
              </CardDescription>
            </CardHeader>
            <CardContent>
              {applications.length === 0 ? (
                <div className="text-center py-8">
                  <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-600 mb-2">No Applications Yet</h3>
                  <p className="text-gray-500 mb-4">Start by browsing available schemes</p>
                  <Button>Browse Schemes</Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {applications.map((app) => (
                    <div key={app.id} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold">{app.schemeName}</h4>
                        <Badge className={getStatusColor(app.status)}>
                          {getStatusIcon(app.status)}
                          <span className="ml-1 capitalize">{app.status}</span>
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-gray-600">Applied Date</p>
                          <p className="font-medium">{new Date(app.appliedDate).toLocaleDateString()}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Amount</p>
                          <p className="font-medium">{app.amount}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Application ID</p>
                          <p className="font-medium">#{app.id.padStart(6, '0')}</p>
                        </div>
                      </div>
                      
                      <div className="flex gap-2 mt-4">
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                        {app.status === 'pending' && (
                          <Button variant="outline" size="sm">
                            Track Status
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Tips */}
          <Card>
            <CardHeader>
              <CardTitle>Application Tips</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Keep documents ready</p>
                    <p className="text-sm text-gray-600">Have all required documents scanned and ready</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Follow up regularly</p>
                    <p className="text-sm text-gray-600">Check application status every few days</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Multiple applications</p>
                    <p className="text-sm text-gray-600">Apply for multiple schemes if eligible</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}