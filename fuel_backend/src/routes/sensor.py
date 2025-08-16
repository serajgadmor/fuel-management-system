from flask import Blueprint, request, jsonify
from src.models.fuel_models import db, Sensor, SensorReading, FuelTank, FuelStation, Notification, NotificationType
from datetime import datetime

sensor_bp = Blueprint("sensor_bp", __name__)

@sensor_bp.route("/sensor/data", methods=["POST"])
def receive_sensor_data():
    data = request.get_json()
    if not data:
        return jsonify({"message": "No JSON data received"}), 400

    device_id = data.get("device_id")
    value = data.get("value")
    timestamp_str = data.get("timestamp")

    if not all([device_id, value]):
        return jsonify({"message": "Missing device_id or value"}), 400

    try:
        value = float(value)
        timestamp = datetime.fromisoformat(timestamp_str.replace("Z", "+00:00")) if timestamp_str else datetime.utcnow()
    except ValueError:
        return jsonify({"message": "Invalid value or timestamp format"}), 400

    sensor = Sensor.query.filter_by(device_id=device_id).first()
    if not sensor:
        return jsonify({"message": "Sensor not found"}), 404

    new_reading = SensorReading(
        sensor_id=sensor.id,
        value=value,
        timestamp=timestamp
    )
    db.session.add(new_reading)

    # Update last reading for the sensor
    sensor.last_reading = value
    sensor.last_reading_timestamp = timestamp

    # Logic to update tank/station fuel level based on sensor type
    if sensor.tank_id:
        tank = FuelTank.query.get(sensor.tank_id)
        if tank:
            # Assuming sensor value is current fuel volume for tank
            tank.current_fuel_volume = value
            # Check for low fuel notification
            if tank.current_fuel_volume < (tank.capacity * 0.2) and tank.status != TankStatus.MAINTENANCE:
                notification = Notification(
                    tank_id=tank.id,
                    type=NotificationType.LOW_FUEL,
                    message=f"Tank {tank.plate_number} fuel level is low: {value} L"
                )
                db.session.add(notification)
            elif tank.current_fuel_volume > (tank.capacity * 0.95) and tank.status != TankStatus.MAINTENANCE:
                notification = Notification(
                    tank_id=tank.id,
                    type=NotificationType.TANK_FULL,
                    message=f"Tank {tank.plate_number} is almost full: {value} L"
                )
                db.session.add(notification)

    elif sensor.station_id:
        station = FuelStation.query.get(sensor.station_id)
        if station:
            # Assuming sensor value is current fuel level for station
            station.current_fuel_level = value
            # Check for low fuel notification
            if station.current_fuel_level < station.min_fuel_threshold:
                notification = Notification(
                    station_id=station.id,
                    type=NotificationType.LOW_FUEL,
                    message=f"Station {station.name} fuel level is critical: {value} L"
                )
                db.session.add(notification)
            elif station.current_fuel_level > station.max_fuel_threshold:
                notification = Notification(
                    station_id=station.id,
                    type=NotificationType.TANK_FULL,
                    message=f"Station {station.name} is almost full: {value} L"
                )
                db.session.add(notification)

    db.session.commit()

    return jsonify({"message": "Sensor data received and processed successfully"}), 200

@sensor_bp.route("/sensors", methods=["GET"])
def get_sensors():
    sensors = Sensor.query.all()
    return jsonify([s.to_dict() for s in sensors]), 200

@sensor_bp.route("/sensor", methods=["POST"])
def create_sensor():
    data = request.get_json()
    if not data:
        return jsonify({"message": "No JSON data received"}), 400

    device_id = data.get("device_id")
    sensor_type = data.get("sensor_type")
    station_id = data.get("station_id")
    tank_id = data.get("tank_id")

    if not all([device_id, sensor_type]):
        return jsonify({"message": "Missing device_id or sensor_type"}), 400

    if sensor_type not in [s.value for s in SensorType]:
        return jsonify({"message": "Invalid sensor_type"}), 400

    if Sensor.query.filter_by(device_id=device_id).first():
        return jsonify({"message": "Sensor with this device_id already exists"}), 409

    new_sensor = Sensor(
        device_id=device_id,
        sensor_type=SensorType[sensor_type],
        station_id=station_id,
        tank_id=tank_id
    )
    db.session.add(new_sensor)
    db.session.commit()

    return jsonify({"message": "Sensor created successfully", "sensor": new_sensor.to_dict()}), 201


