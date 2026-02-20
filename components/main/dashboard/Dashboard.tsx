'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Package, 
  AlertTriangle,
  Calendar,
  Target,
  Star
} from 'lucide-react';

interface DashboardProps {
  userProfile: any;
}

export function Dashboard({ userProfile }: DashboardProps) {
  const [todayStats, setTodayStats] = useState({
    sales: 0,
    revenue: 0,
    waste: 0,
    profit: 0
  });

  const [weeklyGrowth, setWeeklyGrowth] = useState({
    sales: 12.5,
    revenue: 18.2,
    customers: 15.8
  });

  useEffect(() => {
    // Load data from localStorage
    const salesData = JSON.parse(localStorage.getItem('salesData') || '[]');
    const wasteData = JSON.parse(localStorage.getItem('wasteData') || '[]');
    
    const today = new Date().toISOString().split('T')[0];
    
    const todaySales = salesData.filter((sale: any) => 
      sale.date.split('T')[0] === today && sale.vendorId === userProfile.id
    );
    
    const todayWaste = wasteData.filter((waste: any) => 
      waste.date.split('T')[0] === today && waste.vendorId === userProfile.id
    );

    const totalSales = todaySales.reduce((sum: number, sale: any) => sum + sale.quantity, 0);
    const totalWaste = todayWaste.reduce((sum: number, waste: any) => sum + waste.quantity, 0);
    const estimatedRevenue = totalSales * 15; // Average price ₹15
    const estimatedProfit = estimatedRevenue * 0.6; // 60% profit margin

    setTodayStats({
      sales: totalSales,
      revenue: estimatedRevenue,
      waste: totalWaste,
      profit: estimatedProfit
    });
  }, [userProfile.id]);

  const recommendations = [
    {
      type: 'success',
      title: 'बेहतरीन प्रदर्शन!',
      description: 'आपकी आज की बिक्री पिछले सप्ताह से 18% अधिक है।',
      action: 'Keep it up!'
    },
    {
      type: 'warning',
      title: 'स्टॉक चेतावनी',
      description: 'समोसे का स्टॉक कम है। कल के लिए अधिक तैयार करें।',
      action: 'Plan Stock'
    },
    {
      type: 'info',
      title: 'मौसम अपडेट',
      description: 'कल बारिश हो सकती है। इंडोर मेन्यू आइटम्स पर फोकस करें।',
      action: 'View Weather'
    }
  ];

  const quickActions = [
    { title: 'रिकॉर्ड सेल्स', icon: DollarSign, color: 'bg-green-500' },
    { title: 'ट्रैक वेस्ट', icon: AlertTriangle, color: 'bg-red-500' },
    { title: 'व्यू रिपोर्ट्स', icon: TrendingUp, color: 'bg-blue-500' },
    { title: 'प्लान टुमॉरो', icon: Calendar, color: 'bg-purple-500' },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-lg">
        <h1 className="text-2xl font-bold mb-2">
          नमस्ते, {userProfile?.name}! 🌟
        </h1>
        <p className="opacity-90">
          आज आपका बिजनेस कैसा चल रहा है? यहाँ है आपका डेली ओवरव्यू।
        </p>
      </div>

      {/* Today's Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">आज की बिक्री</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{todayStats.sales}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 mr-1" />
              +{weeklyGrowth.sales}% from last week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">आज की कमाई</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{todayStats.revenue}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 mr-1" />
              +{weeklyGrowth.revenue}% from last week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">आज की बर्बादी</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{todayStats.waste}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingDown className="inline h-3 w-3 mr-1" />
              -5% from yesterday
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">अनुमानित लाभ</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{todayStats.profit}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 mr-1" />
              60% profit margin
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Frequently used features for your business
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Button
                  key={index}
                  variant="outline"
                  className="h-20 flex flex-col gap-2 hover:scale-105 transition-transform"
                >
                  <div className={`p-2 rounded-full ${action.color}`}>
                    <Icon className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-sm">{action.title}</span>
                </Button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* AI Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="h-5 w-5 text-yellow-500" />
            AI Recommendations
          </CardTitle>
          <CardDescription>
            Personalized insights for your business
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {recommendations.map((rec, index) => (
            <div
              key={index}
              className={`p-4 rounded-lg border-l-4 ${
                rec.type === 'success' ? 'border-green-500 bg-green-50' :
                rec.type === 'warning' ? 'border-yellow-500 bg-yellow-50' :
                'border-blue-500 bg-blue-50'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-semibold">{rec.title}</h4>
                  <p className="text-sm text-gray-600 mt-1">{rec.description}</p>
                </div>
                <Button variant="outline" size="sm">
                  {rec.action}
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Business Health Score */}
      <Card>
        <CardHeader>
          <CardTitle>Business Health Score</CardTitle>
          <CardDescription>
            Overall performance indicator
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-3xl font-bold text-green-600">85/100</div>
              <p className="text-sm text-gray-600">Excellent Performance</p>
            </div>
            <div className="flex gap-2">
              <Badge variant="secondary">Sales: A+</Badge>
              <Badge variant="secondary">Waste: B+</Badge>
              <Badge variant="secondary">Growth: A</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}