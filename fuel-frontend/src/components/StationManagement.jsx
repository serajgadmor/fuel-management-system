import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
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
import { Textarea } from '@/components/ui/textarea'
import { Plus, Search, Edit, Trash2, MapPin, Fuel, AlertTriangle } from 'lucide-react'

const StationManagement = () => {
  const [stations, setStations] = useState([
    {
      id: 1,
      name: 'محطة الرياض الشرقية',
      code: 'RYD-E-001',
      address: 'شارع الملك فهد، الرياض',
      city: 'الرياض',
      latitude: 24.7136,
      longitude: 46.6753,
      manager_id: 2,
      manager_name: 'أحمد محمد',
      tank_capacity: 50000,
      current_fuel_level: 35000,
      min_fuel_threshold: 10000,
      max_fuel_threshold: 45000,
      is_active: true
    },
    {
      id: 2,
      name: 'محطة جدة الشمالية',
      code: 'JED-N-002',
      address: 'طريق المدينة، جدة',
      city: 'جدة',
      latitude: 21.5429,
      longitude: 39.1728,
      manager_id: 3,
      manager_name: 'محمد علي',
      tank_capacity: 40000,
      current_fuel_level: 8000,
      min_fuel_threshold: 8000,
      max_fuel_threshold: 35000,
      is_active: true
    },
    {
      id: 3,
      name: 'محطة الدمام الصناعية',
      code: 'DAM-I-003',
      address: 'المنطقة الصناعية الثانية، الدمام',
      city: 'الدمام',
      latitude: 26.4207,
      longitude: 50.0888,
      manager_id: 4,
      manager_name: 'سالم أحمد',
      tank_capacity: 60000,
      current_fuel_level: 42000,
      min_fuel_threshold: 12000,
      max_fuel_threshold: 55000,
      is_active: true
    }
  ])

  const [searchTerm, setSearchTerm] = useState('')
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingStation, setEditingStation] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    address: '',
    city: '',
    latitude: '',
    longitude: '',
    tank_capacity: '',
    current_fuel_level: '',
    min_fuel_threshold: '',
    max_fuel_threshold: ''
  })

  const filteredStations = stations.filter(station =>
    station.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    station.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    station.city.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getFuelPercentage = (current, capacity) => {
    return (current / capacity) * 100
  }

  const getFuelStatus = (current, min, max) => {
    if (current <= min) return { status: 'critical', label: 'حرج', color: 'text-red-600' }
    if (current <= min * 1.5) return { status: 'low', label: 'منخفض', color: 'text-yellow-600' }
    if (current >= max) return { status: 'full', label: 'ممتلئ', color: 'text-blue-600' }
    return { status: 'normal', label: 'طبيعي', color: 'text-green-600' }
  }

  const handleAddStation = () => {
    setEditingStation(null)
    setFormData({
      name: '',
      code: '',
      address: '',
      city: '',
      latitude: '',
      longitude: '',
      tank_capacity: '',
      current_fuel_level: '',
      min_fuel_threshold: '',
      max_fuel_threshold: ''
    })
    setIsDialogOpen(true)
  }

  const handleEditStation = (station) => {
    setEditingStation(station)
    setFormData({
      name: station.name,
      code: station.code,
      address: station.address,
      city: station.city,
      latitude: station.latitude.toString(),
      longitude: station.longitude.toString(),
      tank_capacity: station.tank_capacity.toString(),
      current_fuel_level: station.current_fuel_level.toString(),
      min_fuel_threshold: station.min_fuel_threshold.toString(),
      max_fuel_threshold: station.max_fuel_threshold.toString()
    })
    setIsDialogOpen(true)
  }

  const handleDeleteStation = (stationId) => {
    if (window.confirm('هل أنت متأكد من حذف هذه المحطة؟')) {
      setStations(stations.filter(station => station.id !== stationId))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (editingStation) {
      // Update existing station
      setStations(stations.map(station => 
        station.id === editingStation.id 
          ? { 
              ...station, 
              ...formData,
              latitude: parseFloat(formData.latitude),
              longitude: parseFloat(formData.longitude),
              tank_capacity: parseFloat(formData.tank_capacity),
              current_fuel_level: parseFloat(formData.current_fuel_level),
              min_fuel_threshold: parseFloat(formData.min_fuel_threshold),
              max_fuel_threshold: parseFloat(formData.max_fuel_threshold)
            }
          : station
      ))
    } else {
      // Add new station
      const newStation = {
        id: Math.max(...stations.map(s => s.id)) + 1,
        ...formData,
        latitude: parseFloat(formData.latitude),
        longitude: parseFloat(formData.longitude),
        tank_capacity: parseFloat(formData.tank_capacity),
        current_fuel_level: parseFloat(formData.current_fuel_level),
        min_fuel_threshold: parseFloat(formData.min_fuel_threshold),
        max_fuel_threshold: parseFloat(formData.max_fuel_threshold),
        manager_id: null,
        manager_name: null,
        is_active: true
      }
      setStations([...stations, newStation])
    }
    
    setIsDialogOpen(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            إدارة المحطات
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            إدارة محطات الوقود ومراقبة مستويات الوقود
          </p>
        </div>
        <Button onClick={handleAddStation}>
          <Plus className="mr-2 h-4 w-4" />
          إضافة محطة جديدة
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <MapPin className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  إجمالي المحطات
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stations.length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center">
                <div className="h-4 w-4 bg-green-600 rounded-full"></div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  محطات نشطة
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stations.filter(s => s.is_active).length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <AlertTriangle className="h-8 w-8 text-red-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  تحتاج تزويد
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stations.filter(s => s.current_fuel_level <= s.min_fuel_threshold).length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Fuel className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  إجمالي الوقود
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stations.reduce((sum, station) => sum + station.current_fuel_level, 0).toLocaleString()}L
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>قائمة المحطات</CardTitle>
          <CardDescription>
            جميع محطات الوقود ومعلوماتها الحالية
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 rtl:space-x-reverse mb-4">
            <Search className="h-4 w-4 text-gray-400" />
            <Input
              placeholder="البحث عن محطة..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-sm"
            />
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>اسم المحطة</TableHead>
                <TableHead>الكود</TableHead>
                <TableHead>المدينة</TableHead>
                <TableHead>مستوى الوقود</TableHead>
                <TableHead>الحالة</TableHead>
                <TableHead>المدير</TableHead>
                <TableHead>الموقع</TableHead>
                <TableHead>الإجراءات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStations.map((station) => {
                const fuelPercentage = getFuelPercentage(station.current_fuel_level, station.tank_capacity)
                const fuelStatus = getFuelStatus(station.current_fuel_level, station.min_fuel_threshold, station.max_fuel_threshold)
                
                return (
                  <TableRow key={station.id}>
                    <TableCell className="font-medium">{station.name}</TableCell>
                    <TableCell>{station.code}</TableCell>
                    <TableCell>{station.city}</TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span className={fuelStatus.color}>
                            {station.current_fuel_level.toLocaleString()} L
                          </span>
                          <span className="text-gray-500">
                            {fuelPercentage.toFixed(1)}%
                          </span>
                        </div>
                        <Progress value={fuelPercentage} className="h-2" />
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant={
                          fuelStatus.status === 'critical' ? 'destructive' :
                          fuelStatus.status === 'low' ? 'secondary' :
                          fuelStatus.status === 'full' ? 'outline' : 'default'
                        }
                      >
                        {fuelStatus.label}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {station.manager_name || (
                        <span className="text-gray-400">غير محدد</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="h-3 w-3 mr-1" />
                        {station.latitude.toFixed(4)}, {station.longitude.toFixed(4)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2 rtl:space-x-reverse">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEditStation(station)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDeleteStation(station.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Add/Edit Station Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingStation ? 'تعديل المحطة' : 'إضافة محطة جديدة'}
            </DialogTitle>
            <DialogDescription>
              {editingStation 
                ? 'قم بتعديل بيانات المحطة أدناه'
                : 'أدخل بيانات المحطة الجديدة أدناه'
              }
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                  اسم المحطة
                </Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="col-span-3"
                  required
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="code" className="text-right">
                  كود المحطة
                </Label>
                <Input
                  id="code"
                  value={formData.code}
                  onChange={(e) => setFormData({...formData, code: e.target.value})}
                  className="col-span-3"
                  required
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="city" className="text-right">
                  المدينة
                </Label>
                <Input
                  id="city"
                  value={formData.city}
                  onChange={(e) => setFormData({...formData, city: e.target.value})}
                  className="col-span-3"
                  required
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="address" className="text-right">
                  العنوان
                </Label>
                <Textarea
                  id="address"
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                  className="col-span-3"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="latitude" className="text-right col-span-2">
                    خط العرض
                  </Label>
                  <Input
                    id="latitude"
                    type="number"
                    step="any"
                    value={formData.latitude}
                    onChange={(e) => setFormData({...formData, latitude: e.target.value})}
                    className="col-span-2"
                    required
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="longitude" className="text-right col-span-2">
                    خط الطول
                  </Label>
                  <Input
                    id="longitude"
                    type="number"
                    step="any"
                    value={formData.longitude}
                    onChange={(e) => setFormData({...formData, longitude: e.target.value})}
                    className="col-span-2"
                    required
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="tank_capacity" className="text-right col-span-2">
                    سعة الخزان (لتر)
                  </Label>
                  <Input
                    id="tank_capacity"
                    type="number"
                    value={formData.tank_capacity}
                    onChange={(e) => setFormData({...formData, tank_capacity: e.target.value})}
                    className="col-span-2"
                    required
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="current_fuel_level" className="text-right col-span-2">
                    مستوى الوقود (لتر)
                  </Label>
                  <Input
                    id="current_fuel_level"
                    type="number"
                    value={formData.current_fuel_level}
                    onChange={(e) => setFormData({...formData, current_fuel_level: e.target.value})}
                    className="col-span-2"
                    required
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="min_fuel_threshold" className="text-right col-span-2">
                    الحد الأدنى (لتر)
                  </Label>
                  <Input
                    id="min_fuel_threshold"
                    type="number"
                    value={formData.min_fuel_threshold}
                    onChange={(e) => setFormData({...formData, min_fuel_threshold: e.target.value})}
                    className="col-span-2"
                    required
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="max_fuel_threshold" className="text-right col-span-2">
                    الحد الأقصى (لتر)
                  </Label>
                  <Input
                    id="max_fuel_threshold"
                    type="number"
                    value={formData.max_fuel_threshold}
                    onChange={(e) => setFormData({...formData, max_fuel_threshold: e.target.value})}
                    className="col-span-2"
                    required
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button type="submit">
                {editingStation ? 'حفظ التغييرات' : 'إضافة المحطة'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default StationManagement

