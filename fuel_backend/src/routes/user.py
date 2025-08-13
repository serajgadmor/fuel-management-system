from flask import Blueprint, request, jsonify
from src.models.fuel_models import db, User, UserRole
from flask_bcrypt import Bcrypt

user_bp = Blueprint("user_bp", __name__)
bcrypt = Bcrypt()

@user_bp.route("/register", methods=["POST"])
def register_user():
    data = request.get_json()
    username = data.get("username")
    password = data.get("password")
    email = data.get("email")
    full_name = data.get("full_name")
    phone = data.get("phone")
    role_str = data.get("role", "STATION_EMPLOYEE") # الدور الافتراضي

    if not username or not password or not email or not full_name:
        return jsonify({"message": "البيانات المطلوبة ناقصة"}), 400

    if User.query.filter_by(username=username).first():
        return jsonify({"message": "اسم المستخدم موجود بالفعل"}), 409
    if User.query.filter_by(email=email).first():
        return jsonify({"message": "البريد الإلكتروني موجود بالفعل"}), 409

    try:
        role = UserRole[role_str.upper()] # تحويل النص إلى Enum
    except KeyError:
        return jsonify({"message": "دور المستخدم غير صالح"}), 400

    hashed_password = bcrypt.generate_password_hash(password).decode("utf-8")

    new_user = User(
        username=username,
        password_hash=hashed_password,
        email=email,
        full_name=full_name,
        phone=phone,
        role=role
    )

    db.session.add(new_user)
    db.session.commit()

    return jsonify({"message": "تم تسجيل المستخدم بنجاح", "user_id": new_user.id}), 201


