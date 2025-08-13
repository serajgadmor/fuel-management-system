import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { 
  Truck, 
  MapPin, 
  Users, 
  Fuel,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock
} from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts'

const Dashboard = ({ user }) => {
  const [stats, setStats] = useState({
    totalTanks: 24,
    activeTanks: 18,
    totalStations: 12,
    totalUsers: 45,
    totalFuelDelivered: 15420,
    activeRoutes: 6
  })

  // Mock data for charts
  const fuelDeliveryData = [
    { name: 'يناير', delivered: 12000 },
    { name: 'فبراير', delivered: 15000 },
    { name: 'مارس', delivered: 13500 },
    { name: 'أبريل', delivered: 16800 },
    { name: 'مايو', delivered: 14200 },
    { name: 'يونيو', delivered: 18500 }
  ]

  const tankStatusData = [
    { name: 'متاح', value: 12, color: '#10B981' },
    { name: 'في الطريق', value: 6, color: '#F59E0B' },
    { name: 'قيد التحميل', value: 4, color: '#3B82F6' },
    { name: 'صيانة', value: 2, color: '#EF4444' }
  ]

  const recentActivities = [
    {
      id: 1,
      type: 'delivery',
      message: 'تم تسليم 5000 لتر إلى محطة الرياض الشرقية',
      time: 'منذ 30 دقيقة',
      status: 'completed'
    },
    {
      id: 2,
      type: 'route',
      message: 'بدء رحلة جديدة - الصهريج رقم T-001',
      time: 'منذ ساعة',
      status: 'in-progress'
    },
    {
      id: 3,
      type: 'alert',
      message: 'تحذير: مستوى الوقود منخفض في محطة جدة الشمالية',
      time: 'منذ ساعتين',
      status: 'warning'
    },
    {
      id: 4,
      type: 'maintenance',
      message: 'تم إكمال صيانة الصهريج رقم T-015',
      time: 'منذ 3 ساعات',
      status: 'completed'
    }
  ]

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'in-progress':
        return <Clock className="h-4 w-4 text-blue-500" />
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">
          مرحباً بك، {user?.full_name}
        </h1>
        <p className="text-blue-100">
          إليك نظرة عامة على نشاط نظام إدارة صهاريج الوقود اليوم
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">إجمالي الصهاريج</CardTitle>
            <Truck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalTanks}</div>
            <p className="text-xs text-muted-foreground">
              {stats.activeTanks} نشط من أصل {stats.totalTanks}
            </p>
            <Progress 
              value={(stats.activeTanks / stats.totalTanks) * 100} 
              className="mt-2"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">المحطات</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalStations}</div>
            <p className="text-xs text-muted-foreground">
              محطة وقود نشطة
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">المستخدمون</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalUsers}</div>
            <p className="text-xs text-muted-foreground">
              مستخدم مسجل في النظام
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">الوقود المُسلم</CardTitle>
            <Fuel className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalFuelDelivered.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              لتر هذا الشهر
            </p>
            <div className="flex items-center mt-2">
              <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
              <span className="text-xs text-green-500">+12% من الشهر الماضي</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Fuel Delivery Chart */}
        <Card>
          <CardHeader>
            <CardTitle>تسليم الوقود الشهري</CardTitle>
            <CardDescription>
              كمية الوقود المُسلمة خلال الأشهر الستة الماضية
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={fuelDeliveryData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="delivered" fill="#3B82F6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Tank Status Chart */}
        <Card>
          <CardHeader>
            <CardTitle>حالة الصهاريج</CardTitle>
            <CardDescription>
              توزيع الصهاريج حسب الحالة الحالية
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={tankStatusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {tankStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activities */}
      <Card>
        <CardHeader>
          <CardTitle>الأنشطة الأخيرة</CardTitle>
          <CardDescription>
            آخر الأحداث والعمليات في النظام
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-4 rtl:space-x-reverse">
                <div className="mt-1">
                  {getStatusIcon(activity.status)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {activity.message}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default Dashboard

