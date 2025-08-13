import os
import sys
# DON'T CHANGE THIS !!!
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

from flask import Flask, send_from_directory, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from src.models.fuel_models import db, User, FuelTank, FuelStation, Route, UserRole, TankStatus
from src.routes.user import user_bp
from src.routes.auth import auth_bp
from src.routes.users import users_bp
from datetime import timedelta

app = Flask(__name__, static_folder=os.path.join(os.path.dirname(__file__), 'static'))
app.config['SECRET_KEY'] = 'asdf#FGSgvasgf$5$WGT'

# Enable CORS for all routes
CORS(app)

# JWT Configuration
app.config['JWT_SECRET_KEY'] = 'fuel-management-secret-key-2024'  # Change this in production
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = timedelta(hours=24)
jwt = JWTManager(app)

# Register blueprints
app.register_blueprint(user_bp, url_prefix='/api')
app.register_blueprint(auth_bp, url_prefix='/api/auth')
app.register_blueprint(users_bp, url_prefix='/api/users')

# Database configuration
app.config['SQLALCHEMY_DATABASE_URI'] = f"sqlite:///{os.path.join(os.path.dirname(__file__), 'database', 'app.db')}"
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db.init_app(app)

with app.app_context():
    # Create database directory if it doesn't exist
    db_dir = os.path.join(os.path.dirname(__file__), 'database')
    if not os.path.exists(db_dir):
        os.makedirs(db_dir)
    
    db.drop_all()  # Drop existing tables
    db.create_all()  # Create new tables
    
    # Seed initial data
    # Create admin user
    admin_user = User(
        username='admin_user',
        full_name='مدير النظام',
        email='admin@example.com',
        phone='123456789',
        role=UserRole.ADMIN,
        password_hash='admin_pass'  # In production, use proper hashing
    )
    
    # Create station manager
    station_manager = User(
        username='station_manager',
        full_name='أحمد محمد',
        email='ahmed@example.com',
        phone='987654321',
        role=UserRole.STATION_EMPLOYEE,
        password_hash='admin_pass'  # In production, use proper hashing
    )
    
    # Create driver
    driver = User(
        username='driver_001',
        full_name='محمد علي',
        email='mohammed@example.com',
        phone='555666777',
        role=UserRole.DRIVER,
        password_hash='admin_pass'  # In production, use proper hashing
    )
    
    db.session.add(admin_user)
    db.session.add(station_manager)
    db.session.add(driver)
    
    # Create sample tanks
    tank1 = FuelTank(
        plate_number='T-001',
        capacity=25000,
        current_fuel_volume=18500,
        driver_id=None,
        status=TankStatus.AVAILABLE
    )
    
    tank2 = FuelTank(
        plate_number='T-002',
        capacity=30000,
        current_fuel_volume=22000,
        driver_id=None,
        status=TankStatus.IN_TRANSIT
    )
    
    tank3 = FuelTank(
        plate_number='T-003',
        capacity=20000,
        current_fuel_volume=5000,
        driver_id=None,
        status=TankStatus.LOADING
    )
    
    db.session.add(tank1)
    db.session.add(tank2)
    db.session.add(tank3)
    
    # Create sample stations
    station1 = FuelStation(
        name='محطة الرياض الشرقية',
        code='RYD-E-001',
        address='شارع الملك فهد، الرياض',
        city='الرياض',
        latitude=24.7136,
        longitude=46.6753,
        tank_capacity=50000,
        current_fuel_level=35000,
        min_fuel_threshold=10000,
        max_fuel_threshold=45000
    )
    
    station2 = FuelStation(
        name='محطة جدة الشمالية',
        code='JED-N-002',
        address='طريق المدينة، جدة',
        city='جدة',
        latitude=21.5429,
        longitude=39.1728,
        tank_capacity=40000,
        current_fuel_level=8000,
        min_fuel_threshold=8000,
        max_fuel_threshold=35000
    )
    
    station3 = FuelStation(
        name='محطة الدمام الصناعية',
        code='DAM-I-003',
        address='المنطقة الصناعية الثانية، الدمام',
        city='الدمام',
        latitude=26.4207,
        longitude=50.0888,
        tank_capacity=60000,
        current_fuel_level=42000,
        min_fuel_threshold=12000,
        max_fuel_threshold=55000
    )
    
    db.session.add(station1)
    db.session.add(station2)
    db.session.add(station3)
    
    db.session.commit()
    print("Database seeded with initial data!")

# API Routes
@app.route('/api/health')
def health_check():
    return jsonify({'status': 'healthy', 'message': 'النظام يعمل بشكل طبيعي'})

# Dashboard stats endpoint
@app.route('/api/dashboard/stats')
def dashboard_stats():
    try:
        total_fuel = db.session.query(db.func.sum(FuelTank.current_fuel_volume)).scalar() or 0
        total_users = User.query.count()
        total_stations = FuelStation.query.count()
        total_tanks = FuelTank.query.count()
        
        return jsonify({
            'total_fuel': total_fuel,
            'total_users': total_users,
            'total_stations': total_stations,
            'total_tanks': total_tanks,
            'active_routes': 0,  # Will be implemented when routes are added
            'message': 'تم جلب الإحصائيات بنجاح'
        }), 200
        
    except Exception as e:
        return jsonify({'message': f'خطأ في جلب الإحصائيات: {str(e)}'}), 500

# Tanks API endpoints
@app.route('/api/tanks', methods=['GET'])
def get_tanks():
    try:
        tanks = FuelTank.query.all()
        tanks_list = []
        
        for tank in tanks:
            tanks_list.append({
                'id': tank.id,
                'plate_number': tank.plate_number,
                'capacity': tank.capacity,
                'current_fuel_volume': tank.current_fuel_volume,
                'driver_id': tank.driver_id,
                'status': tank.status,
                'last_location_latitude': tank.last_location_latitude,
                'last_location_longitude': tank.last_location_longitude,
                'last_location_timestamp': tank.last_location_timestamp.isoformat() if tank.last_location_timestamp else None
            })
        
        return jsonify({'tanks': tanks_list}), 200
        
    except Exception as e:
        return jsonify({'message': f'خطأ في جلب الصهاريج: {str(e)}'}), 500

# Stations API endpoints
@app.route('/api/stations', methods=['GET'])
def get_stations():
    try:
        stations = FuelStation.query.all()
        stations_list = []
        
        for station in stations:
            stations_list.append({
                'id': station.id,
                'name': station.name,
                'code': station.code,
                'address': station.address,
                'city': station.city,
                'latitude': station.latitude,
                'longitude': station.longitude,
                'tank_capacity': station.tank_capacity,
                'current_fuel_level': station.current_fuel_level,
                'min_fuel_threshold': station.min_fuel_threshold,
                'max_fuel_threshold': station.max_fuel_threshold,
                'is_active': station.is_active
            })
        
        return jsonify({'stations': stations_list}), 200
        
    except Exception as e:
        return jsonify({'message': f'خطأ في جلب المحطات: {str(e)}'}), 500

@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve(path):
    static_folder_path = app.static_folder
    if static_folder_path is None:
        return "Static folder not configured", 404

    if path != "" and os.path.exists(os.path.join(static_folder_path, path)):
        return send_from_directory(static_folder_path, path)
    else:
        index_path = os.path.join(static_folder_path, 'index.html')
        if os.path.exists(index_path):
            return send_from_directory(static_folder_path, 'index.html')
        else:
            return "index.html not found", 404

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)

