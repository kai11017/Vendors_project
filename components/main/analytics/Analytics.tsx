'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { 
  Download, 
  TrendingUp, 
  Calendar,
  Filter,
  RefreshCw
} from 'lucide-react';

interface AnalyticsProps {
  userProfile: any;
}

export function Analytics({ userProfile }: AnalyticsProps) {
  const [timeRange, setTimeRange] = useState<'today' | 'week' | 'month'>('week');
  const [salesData, setSalesData] = useState<any[]>([]);
  const [wasteData, setWasteData] = useState<any[]>([]);

  // Sample data for demonstration
  const weeklySalesData = [
    { day: 'Mon', sales: 45, revenue: 675, waste: 5 },
    { day: 'Tue', sales: 52, revenue: 780, waste: 3 },
    { day: 'Wed', sales: 38, revenue: 570, waste: 8 },
    { day: 'Thu', sales: 61, revenue: 915, waste: 4 },
    { day: 'Fri', sales: 73, revenue: 1095, waste: 2 },
    { day: 'Sat', sales: 89, revenue: 1335, waste: 6 },
    { day: 'Sun', sales: 67, revenue: 1005, waste: 7 }
  ];

  const itemWiseData = [
    { name: 'समोसा', sales: 145, revenue: 2175, percentage: 35 },
    { name: 'चाय', sales: 89, revenue: 890, percentage: 25 },
    { name: 'पानी पूरी', sales: 67, revenue: 1005, percentage: 20 },
    { name: 'चाट', sales: 43, revenue: 860, percentage: 12 },
    { name: 'कॉफी', sales: 32, revenue: 640, percentage: 8 }
  ];

  const wasteAnalysis = [
    { name: 'टमाटर', value: 35, color: '#FF6B6B' },
    { name: 'प्याज', value: 25, color: '#4ECDC4' },
    { name: 'आलू', value: 20, color: '#45B7D1' },
    { name: 'मिर्च', value: 20, color: '#96CEB4' }
  ];

  const predictions = [
    {
      item: 'समोसा',
      tomorrow: 78,
      confidence: 92,
      trend: 'up',
      suggestion: 'Extra 10 pieces recommended'
    },
    {
      item: 'चाय',
      tomorrow: 45,
      confidence: 88,
      trend: 'down',
      suggestion: 'Weather might affect sales'
    },
    {
      item: 'चाट',
      tomorrow: 32,
      confidence: 85,
      trend: 'stable',
      suggestion: 'Normal preparation needed'
    }
  ];

  useEffect(() => {
    // Load actual data from localStorage
    const storedSales = JSON.parse(localStorage.getItem('salesData') || '[]');
    const storedWaste = JSON.parse(localStorage.getItem('wasteData') || '[]');
    
    setSalesData(storedSales.filter((item: any) => item.vendorId === userProfile.id));
    setWasteData(storedWaste.filter((item: any) => item.vendorId === userProfile.id));
  }, [userProfile.id]);

  const exportData = () => {
    const data = {
      sales: salesData,
      waste: wasteData,
      summary: {
        totalSales: weeklySalesData.reduce((sum, day) => sum + day.sales, 0),
        totalRevenue: weeklySalesData.reduce((sum, day) => sum + day.revenue, 0),
        totalWaste: weeklySalesData.reduce((sum, day) => sum + day.waste, 0)
      }
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vendorwise-analytics-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Analytics Dashboard</h1>
          <p className="text-gray-600">Detailed insights into your business performance</p>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Button onClick={exportData} size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Time Range Selector */}
      <div className="flex gap-2">
        {(['today', 'week', 'month'] as const).map((range) => (
          <Button
            key={range}
            variant={timeRange === range ? 'default' : 'outline'}
            size="sm"
            onClick={() => setTimeRange(range)}
          >
            <Calendar className="h-4 w-4 mr-2" />
            {range.charAt(0).toUpperCase() + range.slice(1)}
          </Button>
        ))}
      </div>

      <Tabs defaultValue="sales" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="sales">Sales Trends</TabsTrigger>
          <TabsTrigger value="items">Item Analysis</TabsTrigger>
          <TabsTrigger value="waste">Waste Tracking</TabsTrigger>
          <TabsTrigger value="predictions">AI Predictions</TabsTrigger>
        </TabsList>

        <TabsContent value="sales" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Sales Trend Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Daily Sales Trend</CardTitle>
                <CardDescription>Track your sales performance over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={weeklySalesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Line 
                      type="monotone" 
                      dataKey="sales" 
                      stroke="#3B82F6" 
                      strokeWidth={3}
                      dot={{ fill: '#3B82F6', strokeWidth: 2, r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Revenue Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Daily Revenue</CardTitle>
                <CardDescription>Your earnings throughout the week</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={weeklySalesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`₹${value}`, 'Revenue']} />
                    <Bar 
                      dataKey="revenue" 
                      fill="#10B981"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total Sales</p>
                    <p className="text-2xl font-bold">425 items</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-green-500" />
                </div>
                <p className="text-sm text-green-600 mt-2">+12% from last week</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total Revenue</p>
                    <p className="text-2xl font-bold">₹6,375</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-blue-500" />
                </div>
                <p className="text-sm text-blue-600 mt-2">+18% from last week</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Avg. Daily Sales</p>
                    <p className="text-2xl font-bold">61 items</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-purple-500" />
                </div>
                <p className="text-sm text-purple-600 mt-2">Consistent growth</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="items" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Item-wise Performance</CardTitle>
              <CardDescription>Which items are your bestsellers?</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {itemWiseData.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <h4 className="font-semibold">{item.name}</h4>
                        <p className="text-sm text-gray-600">{item.sales} units sold</p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <p className="font-semibold">₹{item.revenue}</p>
                      <Badge variant="secondary">{item.percentage}%</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="waste" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Waste Distribution</CardTitle>
                <CardDescription>What items are being wasted most?</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={wasteAnalysis}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {wasteAnalysis.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Waste Reduction Tips</CardTitle>
                <CardDescription>AI-powered suggestions to minimize waste</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <h4 className="font-semibold text-green-800">Best Practice</h4>
                  <p className="text-sm text-green-700 mt-1">
                    Buy vegetables in smaller quantities more frequently to maintain freshness.
                  </p>
                </div>
                
                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <h4 className="font-semibold text-yellow-800">Storage Tip</h4>
                  <p className="text-sm text-yellow-700 mt-1">
                    Store tomatoes and onions separately to prevent faster spoilage.
                  </p>
                </div>
                
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h4 className="font-semibold text-blue-800">Planning</h4>
                  <p className="text-sm text-blue-700 mt-1">
                    Use yesterday's leftover vegetables for morning preparations.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="predictions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Tomorrow's Sales Predictions</CardTitle>
              <CardDescription>AI-powered forecasts based on historical data and trends</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {predictions.map((prediction, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-lg">{prediction.item}</h4>
                      <Badge 
                        variant={prediction.trend === 'up' ? 'default' : prediction.trend === 'down' ? 'destructive' : 'secondary'}
                      >
                        {prediction.trend === 'up' ? '↗️ Rising' : prediction.trend === 'down' ? '↘️ Falling' : '➡️ Stable'}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <p className="text-sm text-gray-600">Predicted Sales</p>
                        <p className="text-2xl font-bold">{prediction.tomorrow} units</p>
                      </div>
                      
                      <div>
                        <p className="text-sm text-gray-600">Confidence</p>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-green-500 h-2 rounded-full" 
                              style={{ width: `${prediction.confidence}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-semibold">{prediction.confidence}%</span>
                        </div>
                      </div>
                      
                      <div>
                        <p className="text-sm text-gray-600">AI Suggestion</p>
                        <p className="text-sm text-blue-600 font-medium">{prediction.suggestion}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Market Factors</CardTitle>
              <CardDescription>External factors affecting your predictions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-semibold text-blue-800">Weather Impact</h4>
                  <p className="text-sm text-blue-700 mt-2">
                    Tomorrow: Partly cloudy, 28°C. Good weather for street food sales.
                  </p>
                </div>
                
                <div className="p-4 bg-purple-50 rounded-lg">
                  <h4 className="font-semibold text-purple-800">Day Factor</h4>
                  <p className="text-sm text-purple-700 mt-2">
                    Tuesday typically sees 15% lower footfall compared to weekends.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}