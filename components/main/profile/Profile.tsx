'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  User, 
  Phone, 
  MapPin, 
  Store, 
  Volume2, 
  Mic,
  Bell,
  Shield,
  Download,
  Trash2
} from 'lucide-react';
import { toast } from 'sonner';

interface ProfileProps {
  userProfile: any;
}

export function Profile({ userProfile }: ProfileProps) {
  const [profile, setProfile] = useState(userProfile);
  const [voiceSettings, setVoiceSettings] = useState({
    enabled: true,
    voice: 'female-hindi',
    volume: 0.8,
    speed: 1.0
  });
  const [notifications, setNotifications] = useState({
    sales: true,
    predictions: true,
    schemes: false,
    reminders: true
  });

  const handleSaveProfile = () => {
    localStorage.setItem('vendorwise_profile', JSON.stringify(profile));
    toast.success('Profile updated successfully!');
  };

  const handleVoiceTest = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance('नमस्ते! यह आपकी voice settings का test है।');
      utterance.lang = 'hi-IN';
      utterance.volume = voiceSettings.volume;
      utterance.rate = voiceSettings.speed;
      speechSynthesis.speak(utterance);
    }
  };

  const exportData = () => {
    const data = {
      profile,
      salesData: JSON.parse(localStorage.getItem('salesData') || '[]'),
      wasteData: JSON.parse(localStorage.getItem('wasteData') || '[]'),
      exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vendorwise-data-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast.success('Data exported successfully!');
  };

  const clearAllData = () => {
    if (confirm('Are you sure you want to delete all your data? This cannot be undone.')) {
      localStorage.removeItem('salesData');
      localStorage.removeItem('wasteData');
      toast.success('All data cleared successfully!');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Profile Header */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
              {profile?.name?.charAt(0)?.toUpperCase() || 'V'}
            </div>
            
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-800">{profile?.name}</h2>
              <p className="text-gray-600">{profile?.stallName}</p>
              <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <Phone className="h-4 w-4" />
                  +91 {profile?.phone}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {profile?.location}
                </span>
              </div>
            </div>
            
            <div className="text-right">
              <Badge variant="secondary" className="mb-2">Active Vendor</Badge>
              <p className="text-sm text-gray-500">
                Member since {new Date(profile?.createdAt || Date.now()).toLocaleDateString()}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="profile" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="voice">Voice Settings</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="data">Data & Privacy</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>
                Update your personal and business details
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={profile?.name || ''}
                    onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    value={profile?.phone || ''}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="stallName">Stall/Business Name</Label>
                  <Input
                    id="stallName"
                    value={profile?.stallName || ''}
                    onChange={(e) => setProfile(prev => ({ ...prev, stallName: e.target.value }))}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    value={profile?.location || ''}
                    onChange={(e) => setProfile(prev => ({ ...prev, location: e.target.value }))}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="vendorType">Vendor Type</Label>
                  <Input
                    id="vendorType"
                    value={profile?.vendorType || ''}
                    onChange={(e) => setProfile(prev => ({ ...prev, vendorType: e.target.value }))}
                    placeholder="e.g., Food, Beverages, Snacks"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="experience">Years of Experience</Label>
                  <Input
                    id="experience"
                    type="number"
                    value={profile?.experience || ''}
                    onChange={(e) => setProfile(prev => ({ ...prev, experience: e.target.value }))}
                    placeholder="5"
                  />
                </div>
              </div>
              
              <Button onClick={handleSaveProfile} className="w-full md:w-auto">
                <User className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="voice" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Voice Assistant Settings</CardTitle>
              <CardDescription>
                Customize your AI assistant's voice and behavior
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Enable Voice Responses</h4>
                  <p className="text-sm text-gray-600">AI will speak responses aloud</p>
                </div>
                <Switch
                  checked={voiceSettings.enabled}
                  onCheckedChange={(checked) => 
                    setVoiceSettings(prev => ({ ...prev, enabled: checked }))
                  }
                />
              </div>

              {voiceSettings.enabled && (
                <>
                  <div className="space-y-3">
                    <Label>Voice Profile</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {[
                        { id: 'female-hindi', name: 'Female - Hindi', desc: 'Natural Hindi accent' },
                        { id: 'male-hindi', name: 'Male - Hindi', desc: 'Clear Hindi pronunciation' },
                        { id: 'female-english', name: 'Female - English', desc: 'Indian English accent' },
                        { id: 'male-english', name: 'Male - English', desc: 'Professional tone' }
                      ].map((voice) => (
                        <div
                          key={voice.id}
                          className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                            voiceSettings.voice === voice.id 
                              ? 'border-blue-500 bg-blue-50' 
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                          onClick={() => setVoiceSettings(prev => ({ ...prev, voice: voice.id }))}
                        >
                          <h5 className="font-medium">{voice.name}</h5>
                          <p className="text-sm text-gray-600">{voice.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label>Volume</Label>
                      <span className="text-sm text-gray-600">{Math.round(voiceSettings.volume * 100)}%</span>
                    </div>
                    <Slider
                      value={[voiceSettings.volume]}
                      onValueChange={([value]) => 
                        setVoiceSettings(prev => ({ ...prev, volume: value }))
                      }
                      max={1}
                      min={0}
                      step={0.1}
                    />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label>Speech Speed</Label>
                      <span className="text-sm text-gray-600">{voiceSettings.speed}x</span>
                    </div>
                    <Slider
                      value={[voiceSettings.speed]}
                      onValueChange={([value]) => 
                        setVoiceSettings(prev => ({ ...prev, speed: value }))
                      }
                      max={2}
                      min={0.5}
                      step={0.1}
                    />
                  </div>

                  <Button onClick={handleVoiceTest} variant="outline" className="w-full">
                    <Mic className="h-4 w-4 mr-2" />
                    Test Voice Settings
                  </Button>
                </>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>
                Choose what updates you'd like to receive
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Sales Reminders</h4>
                    <p className="text-sm text-gray-600">Daily reminders to log your sales</p>
                  </div>
                  <Switch
                    checked={notifications.sales}
                    onCheckedChange={(checked) => 
                      setNotifications(prev => ({ ...prev, sales: checked }))
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">AI Predictions</h4>
                    <p className="text-sm text-gray-600">Get tomorrow's sales predictions</p>
                  </div>
                  <Switch
                    checked={notifications.predictions}
                    onCheckedChange={(checked) => 
                      setNotifications(prev => ({ ...prev, predictions: checked }))
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Scheme Updates</h4>
                    <p className="text-sm text-gray-600">New government schemes and updates</p>
                  </div>
                  <Switch
                    checked={notifications.schemes}
                    onCheckedChange={(checked) => 
                      setNotifications(prev => ({ ...prev, schemes: checked }))
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Business Reminders</h4>
                    <p className="text-sm text-gray-600">Stock planning and waste tracking reminders</p>
                  </div>
                  <Switch
                    checked={notifications.reminders}
                    onCheckedChange={(checked) => 
                      setNotifications(prev => ({ ...prev, reminders: checked }))
                    }
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="data" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Data Management</CardTitle>
              <CardDescription>
                Export or delete your data
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <Shield className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-blue-800">Your data is secure</h4>
                    <p className="text-sm text-blue-700 mt-1">
                      All your data is stored locally on your device. We don't share your personal information with third parties.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">Export All Data</h4>
                    <p className="text-sm text-gray-600">Download all your sales, waste, and profile data</p>
                  </div>
                  <Button onClick={exportData} variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>

                <div className="flex items-center justify-between p-4 border border-red-200 rounded-lg">
                  <div>
                    <h4 className="font-medium text-red-800">Delete All Data</h4>
                    <p className="text-sm text-red-600">Permanently delete all your sales and waste records</p>
                  </div>
                  <Button onClick={clearAllData} variant="destructive">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Privacy Policy</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm text-gray-600">
                <p>
                  <strong>Data Collection:</strong> We only collect data you voluntarily provide through the chat interface.
                </p>
                <p>
                  <strong>Data Storage:</strong> All data is stored locally on your device using browser storage.
                </p>
                <p>
                  <strong>Data Sharing:</strong> We do not share your personal data with any third parties.
                </p>
                <p>
                  <strong>Data Security:</strong> Your data is protected using industry-standard security measures.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}