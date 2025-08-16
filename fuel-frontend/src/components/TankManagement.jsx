import { useState, useEffect } from 'react'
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Plus, Search, Edit, Trash2, Truck, MapPin, Fuel } from 'lucide-react'
import api from '../../services/api'; // Import the API service
import MapComponent from './MapComponent'; // Import the MapComponent

const TankManagement = () => {
  const [tanks, setTanks] = useState([]) // Initialize with empty array
  const [searchTerm, setSearchTerm] = useState('')
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingTank, setEditingTank] = useState(null)
  const [formData, setFormData] = useState({
    plate_number: '',
    capacity: '',
    current_fuel_volume: '',
    driver_id: '',
    status: 'AVAILABLE'
  })
  const [loading, setLoading] = useState(true); // Add loading state
  const [error, setError] = useState(null); // Add error state

  // Fetch tanks from API on component mount
  useEffect(() => {
    const fetchTanks = async () => {
      try {
        const response = await api.get("/api/tanks");
        console.log("Fetched Tanks from API:", response.data.tanks); // Log fetched data
        setTanks(response.data.tanks);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching tanks:", err);
        setError(err);
        setLoading(false);
      }
    };

    fetchTanks();
  }, []);

  const filteredTanks = tanks.filter(tank =>
    tank.plate_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (tank.driver_name && tank.driver_name.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  const getStatusLabel = (status) => {
    const statusLabels = {
      'AVAILABLE': 'متاح',
      'IN_TRANSIT': 'في الطريق',
      'LOADING': 'قيد التحميل',
      'UNLOADING': 'قيد التفريغ',
      'MAINTENANCE': 'صيانة'
    }
    return statusLabels[status] || status
  }

  const getStatusBadgeVariant = (status) => {
    switch (status) {
      case 'AVAILABLE':
        return 'default'
      case 'IN_TRANSIT':
        return 'secondary'
      case 'LOADING':
      case 'UNLOADING':
        return 'outline'
      case 'MAINTENANCE':
        return 'destructive'
      default:
        return 'outline'
    }
  }

  const getFuelPercentage = (current, capacity) => {
    return (current / capacity) * 100
  }

  const getFuelLevelColor = (percentage) => {
    if (percentage >= 70) return 'text-green-600'
    if (percentage >= 30) return 'text-yellow-600'
    return 'text-red-600'
  }

  const handleAddTank = () => {
    setEditingTank(null)
    setFormData({
      plate_number: '',
      capacity: '',
      current_fuel_volume: '',
      driver_id: '',
      status: 'AVAILABLE'
    })
    setIsDialogOpen(true)
  }

  const handleEditTank = (tank) => {
    setEditingTank(tank)
    setFormData({
      plate_number: tank.plate_number,
      capacity: tank.capacity.toString(),
      current_fuel_volume: tank.current_fuel_volume.toString(),
      driver_id: tank.driver_id?.toString() || '',
      status: tank.status
    })
    setIsDialogOpen(true)
  }

  const handleDeleteTank = (tankId) => {
    if (window.confirm('هل أنت متأكد من حذف هذا الصهريج؟')) {
      setTanks(tanks.filter(tank => tank.id !== tankId))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (editingTank) {
      // Update existing tank
      setTanks(tanks.map(tank => 
        tank.id === editingTank.id 
          ? { 
              ...tank, 
              ...formData,
              capacity: parseFloat(formData.capacity),
              current_fuel_volume: parseFloat(formData.current_fuel_volume),
              driver_id: formData.driver_id ? parseInt(formData.driver_id) : null
            }
          : tank
      ))
    } else {
      // Add new tank
      const newTank = {
        id: Math.max(...tanks.map(t => t.id)) + 1,
        ...formData,
        capacity: parseFloat(formData.capacity),
        current_fuel_volume: parseFloat(formData.current_fuel_volume),
        driver_id: formData.driver_id ? parseInt(formData.driver_id) : null,
        driver_name: null,
        last_location_latitude: null,
        last_location_longitude: null,
        last_location_timestamp: new Date().toISOString()
      }
      setTanks([...tanks, newTank])
    }
    
    setIsDialogOpen(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            إدارة الصهاريج
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            إدارة أسطول صهاريج الوقود ومتابعة حالتها
          </p>
        </div>
        <Button onClick={handleAddTank}>
          <Plus className="mr-2 h-4 w-4" />
          إضافة صهريج جديد
        </Button>
      </div>

      {loading && <p className="text-center text-gray-500">جاري تحميل الصهاريج...</p>}
      {error && <p className="text-center text-red-500">حدث خطأ أثناء تحميل الصهاريج: {error.message}</p>}
      {!loading && !error && (
        <>
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <Truck className="h-8 w-8 text-blue-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      إجمالي الصهاريج
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {tanks.length}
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
                      متاح
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {tanks.filter(t => t.status === 'AVAILABLE').length}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="h-8 w-8 bg-yellow-100 rounded-full flex items-center justify-center">
                    <div className="h-4 w-4 bg-yellow-600 rounded-full"></div>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      في الطريق
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {tanks.filter(t => t.status === 'IN_TRANSIT').length}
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
                      {tanks.reduce((sum, tank) => sum + tank.current_fuel_volume, 0).toLocaleString()}L
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>قائمة الصهاريج</CardTitle>
              <CardDescription>
                جميع صهاريج الوقود ومعلوماتها الحالية
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-2 rtl:space-x-reverse mb-4">
                <Search className="h-4 w-4 text-gray-400" />
                <Input
                  placeholder="البحث عن صهريج..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="max-w-sm"
                />
              </div>

              {/* MapComponent for Tank Management */}
              <div style={{ marginBottom: '20px' }}>
                  <MapComponent locations={tanks.map(tank => ({
                      latitude: tank.last_location_latitude,
                      longitude: tank.last_location_longitude,
                      name: tank.plate_number,
                      current_fuel_volume: tank.current_fuel_volume
                  }))} />
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>رقم اللوحة</TableHead>
                    <TableHead>السعة</TableHead>
                    <TableHead>مستوى الوقود</TableHead>
                    <TableHead>السائق</TableHead>
                    <TableHead>الحالة</TableHead>
                    <TableHead>آخر موقع</TableHead>
                    <TableHead>الإجراءات</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTanks.map((tank) => {
                    const fuelPercentage = getFuelPercentage(tank.current_fuel_volume, tank.capacity)
                    return (
                      <TableRow key={tank.id}>
                        <TableCell className="font-medium">{tank.plate_number}</TableCell>
                        <TableCell>{tank.capacity.toLocaleString()} L</TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <span className={getFuelLevelColor(fuelPercentage)}>
                                {tank.current_fuel_volume.toLocaleString()} L
                              </span>
                              <span className="text-gray-500">
                                {fuelPercentage.toFixed(1)}%
                              </span>
                            </div>
                            <Progress value={fuelPercentage} className="h-2" />
                          </div>
                        </TableCell>
                        <TableCell>
                          {tank.driver_name || (
                            <span className="text-gray-400">غير محدد</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <Badge variant={getStatusBadgeVariant(tank.status)}>
                            {getStatusLabel(tank.status)}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {tank.last_location_latitude && tank.last_location_longitude ? (
                            <div className="flex items-center text-sm text-gray-600">
                              <MapPin className="h-3 w-3 mr-1" />
                              {tank.last_location_latitude.toFixed(4)}, {tank.last_location_longitude.toFixed(4)}
                            </div>
                          ) : (
                            <span className="text-gray-400">غير متوفر</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2 rtl:space-x-reverse">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleEditTank(tank)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDeleteTank(tank.id)}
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
        </>
      )}

      {/* Add/Edit Tank Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>
              {editingTank ? 'تعديل الصهريج' : 'إضافة صهريج جديد'}
            </DialogTitle>
            <DialogDescription>
              {editingTank 
                ? 'قم بتعديل بيانات الصهريج أدناه'
                : 'أدخل بيانات الصهريج الجديد أدناه'
              }
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="plate_number" className="text-right">
                  رقم اللوحة
                </Label>
                <Input
                  id="plate_number"
                  value={formData.plate_number}
                  onChange={(e) => setFormData({...formData, plate_number: e.target.value})}
                  className="col-span-3"
                  required
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="capacity" className="text-right">
                  السعة (لتر)
                </Label>
                <Input
                  id="capacity"
                  type="number"
                  value={formData.capacity}
                  onChange={(e) => setFormData({...formData, capacity: e.target.value})}
                  className="col-span-3"
                  required
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="current_fuel_volume" className="text-right">
                  مستوى الوقود (لتر)
                </Label>
                <Input
                  id="current_fuel_volume"
                  type="number"
                  value={formData.current_fuel_volume}
                  onChange={(e) => setFormData({...formData, current_fuel_volume: e.target.value})}
                  className="col-span-3"
                  required
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="status" className="text-right">
                  الحالة
                </Label>
                <Select
                  value={formData.status}
                  onValueChange={(value) => setFormData({...formData, status: value})}
                >
                  <SelectTrigger className="col-span-3">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="AVAILABLE">متاح</SelectItem>
                    <SelectItem value="IN_TRANSIT">في الطريق</SelectItem>
                    <SelectItem value="LOADING">قيد التحميل</SelectItem>
                    <SelectItem value="UNLOADING">قيد التفريغ</SelectItem>
                    <SelectItem value="MAINTENANCE">صيانة</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button type="submit">
                {editingTank ? 'حفظ التغييرات' : 'إضافة الصهريج'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default TankManagement



