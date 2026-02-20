'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { MessageSquare, TrendingUp, Shield, Smartphone } from 'lucide-react';
import { toast } from 'sonner';

interface AuthScreenProps {
  onAuthSuccess: (profile: any) => void;
}

export function AuthScreen({ onAuthSuccess }: AuthScreenProps) {
  const [step, setStep] = useState<'phone' | 'otp' | 'profile'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [profile, setProfile] = useState({
    name: '',
    stallName: '',
    location: '',
    vendorType: 'food'
  });

  const handleSendOTP = async () => {
    if (phone.length !== 10) {
      toast.error('Please enter a valid 10-digit phone number');
      return;
    }

    // Simulate OTP sending
    toast.success('OTP sent to your phone!');
    setStep('otp');
  };

  const handleVerifyOTP = async () => {
    if (otp.length !== 6) {
      toast.error('Please enter a valid 6-digit OTP');
      return;
    }

    // Simulate OTP verification
    if (otp === '123456') {
      setStep('profile');
    } else {
      toast.error('Invalid OTP. Try 123456 for demo');
    }
  };

  const handleCompleteProfile = async () => {
    if (!profile.name || !profile.stallName || !profile.location) {
      toast.error('Please fill in all required fields');
      return;
    }

    const completeProfile = {
      ...profile,
      phone,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      voiceSettings: {
        enabled: true,
        voice: 'female-hindi',
        volume: 0.8
      }
    };

    onAuthSuccess(completeProfile);
    toast.success('Welcome to VendorWise!');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">VendorWise</h1>
          <p className="text-gray-600">Your AI Business Assistant</p>
        </div>

        {step === 'phone' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Smartphone className="h-5 w-5" />
                Phone Verification
              </CardTitle>
              <CardDescription>
                Enter your phone number to get started
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="9876543210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                />
              </div>
              <Button onClick={handleSendOTP} className="w-full">
                Send OTP
              </Button>
            </CardContent>
          </Card>
        )}

        {step === 'otp' && (
          <Card>
            <CardHeader>
              <CardTitle>Verify OTP</CardTitle>
              <CardDescription>
                Enter the 6-digit code sent to +91 {phone}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="otp">OTP Code</Label>
                <Input
                  id="otp"
                  type="text"
                  placeholder="123456"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                />
                <p className="text-sm text-gray-500">Demo OTP: 123456</p>
              </div>
              <Button onClick={handleVerifyOTP} className="w-full">
                Verify OTP
              </Button>
              <Button variant="outline" onClick={() => setStep('phone')} className="w-full">
                Change Number
              </Button>
            </CardContent>
          </Card>
        )}

        {step === 'profile' && (
          <Card>
            <CardHeader>
              <CardTitle>Complete Your Profile</CardTitle>
              <CardDescription>
                Tell us about your business
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Your Name *</Label>
                <Input
                  id="name"
                  placeholder="Rajesh Kumar"
                  value={profile.name}
                  onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="stallName">Stall/Business Name *</Label>
                <Input
                  id="stallName"
                  placeholder="Kumar's Chaat Corner"
                  value={profile.stallName}
                  onChange={(e) => setProfile(prev => ({ ...prev, stallName: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Location *</Label>
                <Input
                  id="location"
                  placeholder="Sector 18, Noida"
                  value={profile.location}
                  onChange={(e) => setProfile(prev => ({ ...prev, location: e.target.value }))}
                />
              </div>
              <Button onClick={handleCompleteProfile} className="w-full">
                Complete Setup
              </Button>
            </CardContent>
          </Card>
        )}

        <div className="mt-8 grid grid-cols-3 gap-4 text-center">
          <div>
            <MessageSquare className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <p className="text-sm text-gray-600">AI Chat Assistant</p>
          </div>
          <div>
            <TrendingUp className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <p className="text-sm text-gray-600">Sales Analytics</p>
          </div>
          <div>
            <Shield className="h-8 w-8 text-orange-600 mx-auto mb-2" />
            <p className="text-sm text-gray-600">Scheme Assistance</p>
          </div>
        </div>
      </div>
    </div>
  );
}