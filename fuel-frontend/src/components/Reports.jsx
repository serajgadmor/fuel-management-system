import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell,
  AreaChart,
  Area
} from 'recharts'
import { 
  FileText, 
  Download, 
  Calendar, 
  TrendingUp, 
  TrendingDown,
  Fuel,
  Truck,
  MapPin,
  Clock
} from 'lucide-react'

const Reports = () => {
  const [dateRange, setDateRange] = useState({
    from: '2024-01-01',
    to: '2024-03-15'
  })

  // Mock data for reports
  const fuelDeliveryData = [
    { month: 'يناير', delivered: 125000, planned: 120000 },
    { month: 'فبراير', delivered: 138000, planned: 135000 },
    { month: 'مارس', delivered: 142000, planned: 140000 },
    { month: 'أبريل', delivered: 155000, planned: 150000 },
    { month: 'مايو', delivered: 148000, planned: 155000 },
    { month: 'يونيو', delivered: 162000, planned: 160000 }
  ]

  const tankUtilizationData = [
    { name: 'T-001', utilization: 85, capacity: 25000, trips: 24 },
    { name: 'T-002', utilization: 78, capacity: 30000, trips: 20 },
    { name: 'T-003', utilization: 92, capacity: 20000, trips: 28 },
    { name: 'T-004', utilization: 65, capacity: 25000, trips: 16 },
    { name: 'T-005', utilization: 88, capacity: 22000, trips: 26 }
  ]

  const stationDemandData = [
    { name: 'الرياض الشرقية', demand: 45000, supplied: 42000, efficiency: 93 },
    { name: 'جدة الشمالية', demand: 38000, supplied: 35000, efficiency: 92 },
    { name: 'الدمام الصناعية', demand: 52000, supplied: 50000, efficiency: 96 },
    { name: 'مكة المركزية', demand: 41000, supplied: 39000, efficiency: 95 },
    { name: 'المدينة الجنوبية', demand: 33000, supplied: 31000, efficiency: 94 }
  ]

  const performanceMetrics = [
    { metric: 'إجمالي الوقود المُسلم', value: '1,245,000', unit: 'لتر', change: '+12%', trend: 'up' },
    { metric: 'عدد الرحلات', value: '342', unit: 'رحلة', change: '+8%', trend: 'up' },
    { metric: 'متوسط وقت التسليم', value: '2.3', unit: 'ساعة', change: '-5%', trend: 'down' },
    { metric: 'معدل الاستخدام', value: '82%', unit: '', change: '+3%', trend: 'up' }
  ]

  const recentDeliveries = [
    {
      id: 1,
      date: '2024-03-15',
      tank: 'T-001',
      station: 'محطة الرياض الشرقية',
      driver: 'محمد علي',
      volume: 18500,
      duration: '2.1 ساعة',
      status: 'مكتمل'
    },
    {
      id: 2,
      date: '2024-03-15',
      tank: 'T-003',
      station: 'محطة الدمام الصناعية',
      driver: 'سالم أحمد',
      volume: 15000,
      duration: '1.8 ساعة',
      status: 'مكتمل'
    },
    {
      id: 3,
      date: '2024-03-14',
      tank: 'T-002',
      station: 'محطة جدة الشمالية',
      driver: 'أحمد محمد',
      volume: 22000,
      duration: '2.5 ساعة',
      status: 'مكتمل'
    }
  ]

  const handleExportReport = (reportType) => {
    // Mock export functionality
    console.log(`Exporting ${reportType} report...`)
    alert(`تم تصدير تقرير ${reportType} بنجاح`)
  }

  const getTrendIcon = (trend) => {
    return trend === 'up' ? (
      <TrendingUp className="h-4 w-4 text-green-500" />
    ) : (
      <TrendingDown className="h-4 w-4 text-red-500" />
    )
  }

  const getTrendColor = (trend) => {
    return trend === 'up' ? 'text-green-600' : 'text-red-600'
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            التقارير والإحصائيات
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            تحليل الأداء وإحصائيات النظام
          </p>
        </div>
        <div className="flex space-x-2 rtl:space-x-reverse">
          <Button variant="outline" onClick={() => handleExportReport('شامل')}>
            <Download className="mr-2 h-4 w-4" />
            تصدير التقرير
          </Button>
        </div>
      </div>

      {/* Date Range Filter */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Calendar className="mr-2 h-5 w-5" />
            فترة التقرير
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="from-date">من تاريخ</Label>
              <Input
                id="from-date"
                type="date"
                value={dateRange.from}
                onChange={(e) => setDateRange({...dateRange, from: e.target.value})}
              />
            </div>
            <div>
              <Label htmlFor="to-date">إلى تاريخ</Label>
              <Input
                id="to-date"
                type="date"
                value={dateRange.to}
                onChange={(e) => setDateRange({...dateRange, to: e.target.value})}
              />
            </div>
            <div className="flex items-end">
              <Button className="w-full">
                تحديث التقرير
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {performanceMetrics.map((metric, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {metric.metric}
                  </p>
                  <div className="flex items-baseline mt-1">
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {metric.value}
                    </p>
                    {metric.unit && (
                      <span className="text-sm text-gray-500 ml-1">
                        {metric.unit}
                      </span>
                    )}
                  </div>
                  <div className={`flex items-center mt-1 ${getTrendColor(metric.trend)}`}>
                    {getTrendIcon(metric.trend)}
                    <span className="text-sm ml-1">{metric.change}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Report Tabs */}
      <Tabs defaultValue="delivery" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="delivery">تقرير التسليم</TabsTrigger>
          <TabsTrigger value="utilization">استخدام الصهاريج</TabsTrigger>
          <TabsTrigger value="stations">أداء المحطات</TabsTrigger>
          <TabsTrigger value="operations">العمليات</TabsTrigger>
        </TabsList>

        {/* Delivery Report */}
        <TabsContent value="delivery" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>تقرير تسليم الوقود الشهري</CardTitle>
              <CardDescription>
                مقارنة بين الكمية المخططة والمُسلمة فعلياً
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={fuelDeliveryData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="planned" fill="#E5E7EB" name="مخطط" />
                  <Bar dataKey="delivered" fill="#3B82F6" name="مُسلم" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tank Utilization Report */}
        <TabsContent value="utilization" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>تقرير استخدام الصهاريج</CardTitle>
              <CardDescription>
                معدل استخدام كل صهريج وعدد الرحلات
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={tankUtilizationData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="utilization" fill="#10B981" name="معدل الاستخدام %" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>تفاصيل الصهاريج</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>الصهريج</TableHead>
                    <TableHead>السعة</TableHead>
                    <TableHead>معدل الاستخدام</TableHead>
                    <TableHead>عدد الرحلات</TableHead>
                    <TableHead>الحالة</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {tankUtilizationData.map((tank) => (
                    <TableRow key={tank.name}>
                      <TableCell className="font-medium">{tank.name}</TableCell>
                      <TableCell>{tank.capacity.toLocaleString()} L</TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <span className="mr-2">{tank.utilization}%</span>
                          <div className="w-20 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-green-600 h-2 rounded-full" 
                              style={{ width: `${tank.utilization}%` }}
                            ></div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{tank.trips}</TableCell>
                      <TableCell>
                        <Badge variant={tank.utilization >= 80 ? 'default' : 'secondary'}>
                          {tank.utilization >= 80 ? 'ممتاز' : 'جيد'}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Station Performance Report */}
        <TabsContent value="stations" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>أداء المحطات</CardTitle>
              <CardDescription>
                الطلب مقابل التوريد لكل محطة
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={stationDemandData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="demand" fill="#F59E0B" name="الطلب" />
                  <Bar dataKey="supplied" fill="#3B82F6" name="المُوَرد" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>كفاءة المحطات</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>المحطة</TableHead>
                    <TableHead>الطلب</TableHead>
                    <TableHead>المُوَرد</TableHead>
                    <TableHead>الكفاءة</TableHead>
                    <TableHead>التقييم</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {stationDemandData.map((station) => (
                    <TableRow key={station.name}>
                      <TableCell className="font-medium">{station.name}</TableCell>
                      <TableCell>{station.demand.toLocaleString()} L</TableCell>
                      <TableCell>{station.supplied.toLocaleString()} L</TableCell>
                      <TableCell>{station.efficiency}%</TableCell>
                      <TableCell>
                        <Badge variant={
                          station.efficiency >= 95 ? 'default' :
                          station.efficiency >= 90 ? 'secondary' : 'outline'
                        }>
                          {station.efficiency >= 95 ? 'ممتاز' :
                           station.efficiency >= 90 ? 'جيد' : 'مقبول'}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Operations Report */}
        <TabsContent value="operations" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>آخر العمليات</CardTitle>
              <CardDescription>
                تفاصيل عمليات التسليم الأخيرة
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>التاريخ</TableHead>
                    <TableHead>الصهريج</TableHead>
                    <TableHead>المحطة</TableHead>
                    <TableHead>السائق</TableHead>
                    <TableHead>الكمية</TableHead>
                    <TableHead>المدة</TableHead>
                    <TableHead>الحالة</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentDeliveries.map((delivery) => (
                    <TableRow key={delivery.id}>
                      <TableCell>{new Date(delivery.date).toLocaleDateString('ar-SA')}</TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <Truck className="h-4 w-4 mr-2 text-gray-500" />
                          {delivery.tank}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-2 text-gray-500" />
                          {delivery.station}
                        </div>
                      </TableCell>
                      <TableCell>{delivery.driver}</TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <Fuel className="h-4 w-4 mr-2 text-gray-500" />
                          {delivery.volume.toLocaleString()} L
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-2 text-gray-500" />
                          {delivery.duration}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">
                          {delivery.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default Reports

