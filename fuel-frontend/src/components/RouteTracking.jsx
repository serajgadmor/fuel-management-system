import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Plus, Search, Edit, Trash2, Route, Clock, MapPin, Truck, Play, Pause, CheckCircle } from 'lucide-react'

const RouteTracking = () => {
  const [routes, setRoutes] = useState([
    {
      id: 1,
      tank_id: 1,
      tank_plate: 'T-001',
      driver_id: 1,
      driver_name: 'محمد علي',
      start_location: 'مستودع الرياض الرئيسي',
      end_station_id: 1,
      end_station_name: 'محطة الرياض الشرقية',
      planned_start_time: '2024-03-15T08:00:00',
      actual_start_time: '2024-03-15T08:15:00',
      planned_end_time: '2024-03-15T10:00:00',
      actual_end_time: null,
      status: 'IN_PROGRESS',
      distance: 25.5,
      estimated_fuel_delivery: 18500
    },
    {
      id: 2,
      tank_id: 2,
      tank_plate: 'T-002',
      driver_id: 2,
      driver_name: 'أحمد محمد',
      start_location: 'مستودع جدة',
      end_station_id: 2,
      end_station_name: 'محطة جدة الشمالية',
      planned_start_time: '2024-03-15T09:00:00',
      actual_start_time: null,
      planned_end_time: '2024-03-15T11:30:00',
      actual_end_time: null,
      status: 'PLANNED',
      distance: 32.0,
      estimated_fuel_delivery: 22000
    },
    {
      id: 3,
      tank_id: 3,
      tank_plate: 'T-003',
      driver_id: 3,
      driver_name: 'سالم أحمد',
      start_location: 'مستودع الدمام',
      end_station_id: 3,
      end_station_name: 'محطة الدمام الصناعية',
      planned_start_time: '2024-03-14T14:00:00',
      actual_start_time: '2024-03-14T14:10:00',
      planned_end_time: '2024-03-14T16:00:00',
      actual_end_time: '2024-03-14T15:45:00',
      status: 'COMPLETED',
      distance: 18.2,
      estimated_fuel_delivery: 15000
    }
  ])

  const [searchTerm, setSearchTerm] = useState('')
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingRoute, setEditingRoute] = useState(null)
  const [formData, setFormData] = useState({
    tank_id: '',
    driver_id: '',
    start_location: '',
    end_station_id: '',
    planned_start_time: '',
    planned_end_time: '',
    estimated_fuel_delivery: ''
  })

  const filteredRoutes = routes.filter(route =>
    route.tank_plate.toLowerCase().includes(searchTerm.toLowerCase()) ||
    route.driver_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    route.end_station_name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getStatusLabel = (status) => {
    const statusLabels = {
      'PLANNED': 'مخطط',
      'IN_PROGRESS': 'قيد التنفيذ',
      'COMPLETED': 'مكتمل',
      'CANCELLED': 'ملغي'
    }
    return statusLabels[status] || status
  }

  const getStatusBadgeVariant = (status) => {
    switch (status) {
      case 'PLANNED':
        return 'outline'
      case 'IN_PROGRESS':
        return 'default'
      case 'COMPLETED':
        return 'secondary'
      case 'CANCELLED':
        return 'destructive'
      default:
        return 'outline'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'PLANNED':
        return <Clock className="h-4 w-4" />
      case 'IN_PROGRESS':
        return <Play className="h-4 w-4" />
      case 'COMPLETED':
        return <CheckCircle className="h-4 w-4" />
      case 'CANCELLED':
        return <Pause className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  const handleAddRoute = () => {
    setEditingRoute(null)
    setFormData({
      tank_id: '',
      driver_id: '',
      start_location: '',
      end_station_id: '',
      planned_start_time: '',
      planned_end_time: '',
      estimated_fuel_delivery: ''
    })
    setIsDialogOpen(true)
  }

  const handleEditRoute = (route) => {
    setEditingRoute(route)
    setFormData({
      tank_id: route.tank_id.toString(),
      driver_id: route.driver_id.toString(),
      start_location: route.start_location,
      end_station_id: route.end_station_id.toString(),
      planned_start_time: route.planned_start_time.slice(0, 16),
      planned_end_time: route.planned_end_time.slice(0, 16),
      estimated_fuel_delivery: route.estimated_fuel_delivery.toString()
    })
    setIsDialogOpen(true)
  }

  const handleDeleteRoute = (routeId) => {
    if (window.confirm('هل أنت متأكد من حذف هذا المسار؟')) {
      setRoutes(routes.filter(route => route.id !== routeId))
    }
  }

  const handleStartRoute = (routeId) => {
    setRoutes(routes.map(route => 
      route.id === routeId 
        ? { 
            ...route, 
            status: 'IN_PROGRESS',
            actual_start_time: new Date().toISOString()
          }
        : route
    ))
  }

  const handleCompleteRoute = (routeId) => {
    setRoutes(routes.map(route => 
      route.id === routeId 
        ? { 
            ...route, 
            status: 'COMPLETED',
            actual_end_time: new Date().toISOString()
          }
        : route
    ))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (editingRoute) {
      // Update existing route
      setRoutes(routes.map(route => 
        route.id === editingRoute.id 
          ? { 
              ...route, 
              ...formData,
              tank_id: parseInt(formData.tank_id),
              driver_id: parseInt(formData.driver_id),
              end_station_id: parseInt(formData.end_station_id),
              estimated_fuel_delivery: parseFloat(formData.estimated_fuel_delivery)
            }
          : route
      ))
    } else {
      // Add new route
      const newRoute = {
        id: Math.max(...routes.map(r => r.id)) + 1,
        ...formData,
        tank_id: parseInt(formData.tank_id),
        driver_id: parseInt(formData.driver_id),
        end_station_id: parseInt(formData.end_station_id),
        estimated_fuel_delivery: parseFloat(formData.estimated_fuel_delivery),
        tank_plate: `T-${formData.tank_id.padStart(3, '0')}`,
        driver_name: 'سائق جديد',
        end_station_name: 'محطة جديدة',
        actual_start_time: null,
        actual_end_time: null,
        status: 'PLANNED',
        distance: 0
      }
      setRoutes([...routes, newRoute])
    }
    
    setIsDialogOpen(false)
  }

  const formatDateTime = (dateString) => {
    if (!dateString) return 'غير محدد'
    return new Date(dateString).toLocaleString('ar-SA', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            تتبع المسارات
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            متابعة رحلات الصهاريج وتتبع التسليم
          </p>
        </div>
        <Button onClick={handleAddRoute}>
          <Plus className="mr-2 h-4 w-4" />
          إضافة مسار جديد
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Route className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  إجمالي المسارات
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {routes.length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Play className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  قيد التنفيذ
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {routes.filter(r => r.status === 'IN_PROGRESS').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Clock className="h-8 w-8 text-yellow-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  مخطط
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {routes.filter(r => r.status === 'PLANNED').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <CheckCircle className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  مكتمل
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {routes.filter(r => r.status === 'COMPLETED').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>قائمة المسارات</CardTitle>
          <CardDescription>
            جميع مسارات التسليم ومعلوماتها الحالية
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 rtl:space-x-reverse mb-4">
            <Search className="h-4 w-4 text-gray-400" />
            <Input
              placeholder="البحث عن مسار..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-sm"
            />
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>الصهريج</TableHead>
                <TableHead>السائق</TableHead>
                <TableHead>من</TableHead>
                <TableHead>إلى</TableHead>
                <TableHead>الوقت المخطط</TableHead>
                <TableHead>الوقت الفعلي</TableHead>
                <TableHead>الحالة</TableHead>
                <TableHead>الإجراءات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRoutes.map((route) => (
                <TableRow key={route.id}>
                  <TableCell>
                    <div className="flex items-center">
                      <Truck className="h-4 w-4 mr-2 text-gray-500" />
                      <span className="font-medium">{route.tank_plate}</span>
                    </div>
                  </TableCell>
                  <TableCell>{route.driver_name}</TableCell>
                  <TableCell>
                    <div className="flex items-center text-sm">
                      <MapPin className="h-3 w-3 mr-1 text-gray-400" />
                      {route.start_location}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center text-sm">
                      <MapPin className="h-3 w-3 mr-1 text-gray-400" />
                      {route.end_station_name}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div>البداية: {formatDateTime(route.planned_start_time)}</div>
                      <div className="text-gray-500">النهاية: {formatDateTime(route.planned_end_time)}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div>{route.actual_start_time ? formatDateTime(route.actual_start_time) : 'لم تبدأ'}</div>
                      <div className="text-gray-500">
                        {route.actual_end_time ? formatDateTime(route.actual_end_time) : 'لم تنته'}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusBadgeVariant(route.status)} className="flex items-center w-fit">
                      {getStatusIcon(route.status)}
                      <span className="ml-1">{getStatusLabel(route.status)}</span>
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2 rtl:space-x-reverse">
                      {route.status === 'PLANNED' && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleStartRoute(route.id)}
                          className="text-green-600 hover:text-green-700"
                        >
                          <Play className="h-4 w-4" />
                        </Button>
                      )}
                      {route.status === 'IN_PROGRESS' && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleCompleteRoute(route.id)}
                          className="text-blue-600 hover:text-blue-700"
                        >
                          <CheckCircle className="h-4 w-4" />
                        </Button>
                      )}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditRoute(route)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteRoute(route.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Add/Edit Route Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>
              {editingRoute ? 'تعديل المسار' : 'إضافة مسار جديد'}
            </DialogTitle>
            <DialogDescription>
              {editingRoute 
                ? 'قم بتعديل بيانات المسار أدناه'
                : 'أدخل بيانات المسار الجديد أدناه'
              }
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="tank_id" className="text-right">
                  الصهريج
                </Label>
                <Select
                  value={formData.tank_id}
                  onValueChange={(value) => setFormData({...formData, tank_id: value})}
                >
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="اختر الصهريج" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">T-001</SelectItem>
                    <SelectItem value="2">T-002</SelectItem>
                    <SelectItem value="3">T-003</SelectItem>
                    <SelectItem value="4">T-004</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="driver_id" className="text-right">
                  السائق
                </Label>
                <Select
                  value={formData.driver_id}
                  onValueChange={(value) => setFormData({...formData, driver_id: value})}
                >
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="اختر السائق" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">محمد علي</SelectItem>
                    <SelectItem value="2">أحمد محمد</SelectItem>
                    <SelectItem value="3">سالم أحمد</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="start_location" className="text-right">
                  نقطة البداية
                </Label>
                <Input
                  id="start_location"
                  value={formData.start_location}
                  onChange={(e) => setFormData({...formData, start_location: e.target.value})}
                  className="col-span-3"
                  required
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="end_station_id" className="text-right">
                  المحطة المقصودة
                </Label>
                <Select
                  value={formData.end_station_id}
                  onValueChange={(value) => setFormData({...formData, end_station_id: value})}
                >
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="اختر المحطة" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">محطة الرياض الشرقية</SelectItem>
                    <SelectItem value="2">محطة جدة الشمالية</SelectItem>
                    <SelectItem value="3">محطة الدمام الصناعية</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="planned_start_time" className="text-right">
                  وقت البداية
                </Label>
                <Input
                  id="planned_start_time"
                  type="datetime-local"
                  value={formData.planned_start_time}
                  onChange={(e) => setFormData({...formData, planned_start_time: e.target.value})}
                  className="col-span-3"
                  required
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="planned_end_time" className="text-right">
                  وقت النهاية
                </Label>
                <Input
                  id="planned_end_time"
                  type="datetime-local"
                  value={formData.planned_end_time}
                  onChange={(e) => setFormData({...formData, planned_end_time: e.target.value})}
                  className="col-span-3"
                  required
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="estimated_fuel_delivery" className="text-right">
                  كمية الوقود (لتر)
                </Label>
                <Input
                  id="estimated_fuel_delivery"
                  type="number"
                  value={formData.estimated_fuel_delivery}
                  onChange={(e) => setFormData({...formData, estimated_fuel_delivery: e.target.value})}
                  className="col-span-3"
                  required
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit">
                {editingRoute ? 'حفظ التغييرات' : 'إضافة المسار'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default RouteTracking

