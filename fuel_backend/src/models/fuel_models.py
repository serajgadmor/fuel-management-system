from flask_sqlalchemy import SQLAlchemy
from datetime import datetime
from enum import Enum

db = SQLAlchemy()

class UserRole(Enum):
    ADMIN = "ADMIN"
    STATION_EMPLOYEE = "STATION_EMPLOYEE"
    DRIVER = "DRIVER"

class TankStatus(Enum):
    AVAILABLE = "AVAILABLE"
    IN_TRANSIT = "IN_TRANSIT"
    LOADING = "LOADING"
    UNLOADING = "UNLOADING"
    MAINTENANCE = "MAINTENANCE"

class SensorType(Enum):
    ULTRASONIC = "ULTRASONIC"
    CAPACITIVE = "CAPACITIVE"

class RouteStatus(Enum):
    PLANNED = "PLANNED"
    IN_PROGRESS = "IN_PROGRESS"
    COMPLETED = "COMPLETED"
    CANCELLED = "CANCELLED"

class OperationType(Enum):
    LOADING = "LOADING"
    UNLOADING = "UNLOADING"

class NotificationType(Enum):
    LOW_FUEL = "LOW_FUEL"
    TANK_FULL = "TANK_FULL"
    TANK_STATUS_CHANGE = "TANK_STATUS_CHANGE"
    ROUTE_ALERT = "ROUTE_ALERT"
    SENSOR_ISSUE = "SENSOR_ISSUE"
    SYSTEM_ALERT = "SYSTEM_ALERT"

class User(db.Model):
    __tablename__ = 'users'
    
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    username = db.Column(db.String(50), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    email = db.Column(db.String(100), unique=True, nullable=False)
    full_name = db.Column(db.String(100), nullable=False)
    phone = db.Column(db.String(20))
    role = db.Column(db.Enum(UserRole), nullable=False)
    is_active = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    last_login = db.Column(db.DateTime)
    
    # العلاقات
    managed_stations = db.relationship('FuelStation', backref='manager', lazy=True)
    driver_profile = db.relationship('Driver', backref='user', uselist=False)
    created_routes = db.relationship('Route', backref='creator', lazy=True)
    operations = db.relationship('FuelOperation', backref='operator', lazy=True)
    notifications = db.relationship('Notification', backref='user', lazy=True)
    audit_logs = db.relationship('AuditLog', backref='user', lazy=True)
    
    def to_dict(self):
        return {
            'id': self.id,
            'username': self.username,
            'email': self.email,
            'full_name': self.full_name,
            'phone': self.phone,
            'role': self.role.value if self.role else None,
            'is_active': self.is_active,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'last_login': self.last_login.isoformat() if self.last_login else None
        }

class FuelStation(db.Model):
    __tablename__ = 'fuel_stations'
    
    id = db.Column(db.BigInteger, primary_key=True, autoincrement=True)
    name = db.Column(db.String(100), nullable=False)
    code = db.Column(db.String(20), unique=True, nullable=False)
    address = db.Column(db.Text, nullable=False)
    city = db.Column(db.String(50), nullable=False)
    latitude = db.Column(db.Numeric(10, 8), nullable=False)
    longitude = db.Column(db.Numeric(11, 8), nullable=False)
    manager_id = db.Column(db.BigInteger, db.ForeignKey('users.id'))
    tank_capacity = db.Column(db.Numeric(10, 2), nullable=False)
    current_fuel_level = db.Column(db.Numeric(10, 2), default=0)
    min_fuel_threshold = db.Column(db.Numeric(10, 2), nullable=False)
    max_fuel_threshold = db.Column(db.Numeric(10, 2), nullable=False)
    is_active = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # العلاقات
    sensors = db.relationship('Sensor', backref='station', lazy=True)
    routes = db.relationship('Route', backref='end_station', lazy=True)
    operations = db.relationship('FuelOperation', backref='station', lazy=True)
    notifications = db.relationship('Notification', backref='station', lazy=True)
    
    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'code': self.code,
            'address': self.address,
            'city': self.city,
            'latitude': float(self.latitude) if self.latitude else None,
            'longitude': float(self.longitude) if self.longitude else None,
            'manager_id': self.manager_id,
            'tank_capacity': float(self.tank_capacity) if self.tank_capacity else None,
            'current_fuel_level': float(self.current_fuel_level) if self.current_fuel_level else None,
            'min_fuel_threshold': float(self.min_fuel_threshold) if self.min_fuel_threshold else None,
            'max_fuel_threshold': float(self.max_fuel_threshold) if self.max_fuel_threshold else None,
            'is_active': self.is_active,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

class Driver(db.Model):
    __tablename__ = 'drivers'
    
    id = db.Column(db.BigInteger, primary_key=True, autoincrement=True)
    user_id = db.Column(db.BigInteger, db.ForeignKey('users.id'), unique=True, nullable=False)
    license_number = db.Column(db.String(50), unique=True, nullable=False)
    date_of_birth = db.Column(db.Date)
    hire_date = db.Column(db.Date, default=datetime.utcnow().date())
    is_available = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # العلاقات
    tanks = db.relationship('FuelTank', backref='driver', lazy=True)
    routes = db.relationship('Route', backref='driver', lazy=True)
    
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'license_number': self.license_number,
            'date_of_birth': self.date_of_birth.isoformat() if self.date_of_birth else None,
            'hire_date': self.hire_date.isoformat() if self.hire_date else None,
            'is_available': self.is_available,
            'user': self.user.to_dict() if self.user else None
        }

class FuelTank(db.Model):
    __tablename__ = 'fuel_tanks'
    
    id = db.Column(db.BigInteger, primary_key=True, autoincrement=True)
    plate_number = db.Column(db.String(50), unique=True, nullable=False)
    capacity = db.Column(db.Numeric(10, 2), nullable=False)
    current_fuel_volume = db.Column(db.Numeric(10, 2), default=0)
    driver_id = db.Column(db.BigInteger, db.ForeignKey('drivers.id'))
    status = db.Column(db.Enum(TankStatus), nullable=False)
    last_location_latitude = db.Column(db.Numeric(10, 8))
    last_location_longitude = db.Column(db.Numeric(11, 8))
    last_location_timestamp = db.Column(db.DateTime)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # العلاقات
    sensors = db.relationship('Sensor', backref='tank', lazy=True)
    routes = db.relationship('Route', backref='tank', lazy=True)
    operations = db.relationship('FuelOperation', backref='tank', lazy=True)
    notifications = db.relationship('Notification', backref='tank', lazy=True)
    
    def to_dict(self):
        return {
            'id': self.id,
            'plate_number': self.plate_number,
            'capacity': float(self.capacity) if self.capacity else None,
            'current_fuel_volume': float(self.current_fuel_volume) if self.current_fuel_volume else None,
            'driver_id': self.driver_id,
            'status': self.status.value if self.status else None,
            'last_location_latitude': float(self.last_location_latitude) if self.last_location_latitude else None,
            'last_location_longitude': float(self.last_location_longitude) if self.last_location_longitude else None,
            'last_location_timestamp': self.last_location_timestamp.isoformat() if self.last_location_timestamp else None,
            'driver': self.driver.to_dict() if self.driver else None
        }

class Sensor(db.Model):
    __tablename__ = 'sensors'
    
    id = db.Column(db.BigInteger, primary_key=True, autoincrement=True)
    device_id = db.Column(db.String(100), unique=True, nullable=False)
    station_id = db.Column(db.BigInteger, db.ForeignKey('fuel_stations.id'))
    tank_id = db.Column(db.BigInteger, db.ForeignKey('fuel_tanks.id'))
    sensor_type = db.Column(db.Enum(SensorType), nullable=False)
    last_reading = db.Column(db.Numeric(10, 2))
    last_reading_timestamp = db.Column(db.DateTime)
    is_active = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    readings = db.relationship('SensorReading', backref='sensor', lazy=True)

    def to_dict(self):
        return {
            'id': self.id,
            'device_id': self.device_id,
            'station_id': self.station_id,
            'tank_id': self.tank_id,
            'sensor_type': self.sensor_type.value if self.sensor_type else None,
            'last_reading': float(self.last_reading) if self.last_reading else None,
            'last_reading_timestamp': self.last_reading_timestamp.isoformat() if self.last_reading_timestamp else None,
            'is_active': self.is_active
        }

class SensorReading(db.Model):
    __tablename__ = 'sensor_readings'

    id = db.Column(db.BigInteger, primary_key=True, autoincrement=True)
    sensor_id = db.Column(db.BigInteger, db.ForeignKey('sensors.id'), nullable=False)
    value = db.Column(db.Numeric(10, 2), nullable=False) # e.g., fuel level in liters, or distance in cm
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'sensor_id': self.sensor_id,
            'value': float(self.value) if self.value else None,
            'timestamp': self.timestamp.isoformat() if self.timestamp else None
        }

class Route(db.Model):
    __tablename__ = 'routes'
    
    id = db.Column(db.BigInteger, primary_key=True, autoincrement=True)
    tank_id = db.Column(db.BigInteger, db.ForeignKey('fuel_tanks.id'), nullable=False)
    driver_id = db.Column(db.BigInteger, db.ForeignKey('drivers.id'), nullable=False)
    start_location_latitude = db.Column(db.Numeric(10, 8), nullable=False)
    start_location_longitude = db.Column(db.Numeric(11, 8), nullable=False)
    end_station_id = db.Column(db.BigInteger, db.ForeignKey('fuel_stations.id'), nullable=False)
    planned_start_time = db.Column(db.DateTime, nullable=False)
    actual_start_time = db.Column(db.DateTime)
    planned_end_time = db.Column(db.DateTime)
    actual_end_time = db.Column(db.DateTime)
    status = db.Column(db.Enum(RouteStatus), nullable=False)
    created_by = db.Column(db.BigInteger, db.ForeignKey('users.id'), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'tank_id': self.tank_id,
            'driver_id': self.driver_id,
            'start_location_latitude': float(self.start_location_latitude) if self.start_location_latitude else None,
            'start_location_longitude': float(self.start_location_longitude) if self.start_location_longitude else None,
            'end_station_id': self.end_station_id,
            'planned_start_time': self.planned_start_time.isoformat() if self.planned_start_time else None,
            'actual_start_time': self.actual_start_time.isoformat() if self.actual_start_time else None,
            'planned_end_time': self.planned_end_time.isoformat() if self.planned_end_time else None,
            'actual_end_time': self.actual_end_time.isoformat() if self.actual_end_time else None,
            'status': self.status.value if self.status else None,
            'created_by': self.created_by,
            'tank': self.tank.to_dict() if self.tank else None,
            'driver': self.driver.to_dict() if self.driver else None,
            'end_station': self.end_station.to_dict() if self.end_station else None
        }

class FuelOperation(db.Model):
    __tablename__ = 'fuel_operations'
    
    id = db.Column(db.BigInteger, primary_key=True, autoincrement=True)
    station_id = db.Column(db.BigInteger, db.ForeignKey('fuel_stations.id'), nullable=False)
    tank_id = db.Column(db.BigInteger, db.ForeignKey('fuel_tanks.id'), nullable=False)
    operation_type = db.Column(db.Enum(OperationType), nullable=False)
    volume = db.Column(db.Numeric(10, 2), nullable=False)
    operation_timestamp = db.Column(db.DateTime, default=datetime.utcnow)
    operator_id = db.Column(db.BigInteger, db.ForeignKey('users.id'), nullable=False)
    notes = db.Column(db.Text)
    
    def to_dict(self):
        return {
            'id': self.id,
            'station_id': self.station_id,
            'tank_id': self.tank_id,
            'operation_type': self.operation_type.value if self.operation_type else None,
            'volume': float(self.volume) if self.volume else None,
            'operation_timestamp': self.operation_timestamp.isoformat() if self.operation_timestamp else None,
            'operator_id': self.operator_id,
            'notes': self.notes,
            'station': self.station.to_dict() if self.station else None,
            'tank': self.tank.to_dict() if self.tank else None,
            'operator': self.operator.to_dict() if self.operator else None
        }

class Notification(db.Model):
    __tablename__ = 'notifications'
    
    id = db.Column(db.BigInteger, primary_key=True, autoincrement=True)
    user_id = db.Column(db.BigInteger, db.ForeignKey('users.id'))
    station_id = db.Column(db.BigInteger, db.ForeignKey('fuel_stations.id'))
    tank_id = db.Column(db.BigInteger, db.ForeignKey('fuel_tanks.id'))
    type = db.Column(db.Enum(NotificationType), nullable=False)
    message = db.Column(db.Text, nullable=False)
    is_read = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'station_id': self.station_id,
            'tank_id': self.tank_id,
            'type': self.type.value if self.type else None,
            'message': self.message,
            'is_read': self.is_read,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

class AuditLog(db.Model):
    __tablename__ = 'audit_logs'
    
    id = db.Column(db.BigInteger, primary_key=True, autoincrement=True)
    user_id = db.Column(db.BigInteger, db.ForeignKey('users.id'))
    action_type = db.Column(db.String(100), nullable=False)
    entity_type = db.Column(db.String(100))
    entity_id = db.Column(db.BigInteger)
    details = db.Column(db.Text)
    ip_address = db.Column(db.String(45))
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'action_type': self.action_type,
            'entity_type': self.entity_type,
            'entity_id': self.entity_id,
            'details': self.details,
            'ip_address': self.ip_address,
            'timestamp': self.timestamp.isoformat() if self.timestamp else None,
            'user': self.user.to_dict() if self.user else None
        }





