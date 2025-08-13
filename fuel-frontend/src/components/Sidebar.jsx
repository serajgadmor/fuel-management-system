import { Link, useLocation } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { 
  LayoutDashboard, 
  Users, 
  Truck, 
  MapPin, 
  Route, 
  BarChart3,
  Fuel,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'
import { Button } from '@/components/ui/button'

const Sidebar = ({ isOpen, onToggle, userRole }) => {
  const location = useLocation()

  const menuItems = [
    {
      title: 'لوحة التحكم',
      href: '/dashboard',
      icon: LayoutDashboard,
      roles: ['ADMIN', 'STATION_EMPLOYEE', 'DRIVER']
    },
    {
      title: 'إدارة المستخدمين',
      href: '/users',
      icon: Users,
      roles: ['ADMIN']
    },
    {
      title: 'إدارة الصهاريج',
      href: '/tanks',
      icon: Truck,
      roles: ['ADMIN', 'STATION_EMPLOYEE']
    },
    {
      title: 'إدارة المحطات',
      href: '/stations',
      icon: MapPin,
      roles: ['ADMIN']
    },
    {
      title: 'تتبع المسارات',
      href: '/routes',
      icon: Route,
      roles: ['ADMIN', 'STATION_EMPLOYEE', 'DRIVER']
    },
    {
      title: 'التقارير',
      href: '/reports',
      icon: BarChart3,
      roles: ['ADMIN', 'STATION_EMPLOYEE']
    }
  ]

  const filteredMenuItems = menuItems.filter(item => 
    item.roles.includes(userRole)
  )

  return (
    <div className={cn(
      "bg-white dark:bg-gray-800 shadow-lg transition-all duration-300 ease-in-out",
      isOpen ? "w-64" : "w-16"
    )}>
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        {isOpen && (
          <div className="flex items-center space-x-2 rtl:space-x-reverse">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Fuel className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900 dark:text-white">
                نظام الوقود
              </h1>
            </div>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggle}
          className="p-2"
        >
          {isOpen ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
      </div>

      <nav className="mt-6">
        <ul className="space-y-2 px-3">
          {filteredMenuItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.href

            return (
              <li key={item.href}>
                <Link
                  to={item.href}
                  className={cn(
                    "flex items-center px-3 py-2 rounded-lg transition-colors duration-200",
                    isActive
                      ? "bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300"
                      : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700",
                    !isOpen && "justify-center"
                  )}
                >
                  <Icon className={cn("h-5 w-5", isOpen && "ml-3")} />
                  {isOpen && (
                    <span className="text-sm font-medium">{item.title}</span>
                  )}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}

export default Sidebar

