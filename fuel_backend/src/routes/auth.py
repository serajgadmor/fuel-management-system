from flask import Blueprint, request, jsonify
from werkzeug.security import check_password_hash
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from src.models.fuel_models import User, db

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/login', methods=['POST'])
def login():
    try:
        data = request.get_json()
        username = data.get('username')
        password = data.get('password')
        
        if not username or not password:
            return jsonify({'message': 'اسم المستخدم وكلمة المرور مطلوبان'}), 400
        
        # Find user by username
        user = User.query.filter_by(username=username).first()
        
        if not user:
            return jsonify({'message': 'اسم المستخدم غير صحيح'}), 401
        
        # Check password (for demo, we'll use simple comparison)
        # In production, use proper password hashing
        if password != 'admin_pass':  # Demo password
            return jsonify({'message': 'كلمة المرور غير صحيحة'}), 401
        
        # Create access token
        access_token = create_access_token(identity=user.id)
        
        return jsonify({
            'access_token': access_token,
            'user': {
                'id': user.id,
                'username': user.username,
                'full_name': user.full_name,
                'role': user.role
            },
            'message': 'تم تسجيل الدخول بنجاح'
        }), 200
        
    except Exception as e:
        return jsonify({'message': f'خطأ في تسجيل الدخول: {str(e)}'}), 500

@auth_bp.route('/register', methods=['POST'])
def register():
    try:
        data = request.get_json()
        
        # Check if username already exists
        existing_user = User.query.filter_by(username=data['username']).first()
        if existing_user:
            return jsonify({'message': 'اسم المستخدم موجود بالفعل'}), 400
        
        # Create new user
        new_user = User(
            username=data['username'],
            full_name=data['full_name'],
            email=data['email'],
            phone=data.get('phone'),
            role=data.get('role', 'STATION_EMPLOYEE')
        )
        
        db.session.add(new_user)
        db.session.commit()
        
        return jsonify({
            'message': 'تم تسجيل المستخدم بنجاح',
            'user_id': new_user.id
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': f'خطأ في تسجيل المستخدم: {str(e)}'}), 500

@auth_bp.route('/profile', methods=['GET'])
@jwt_required()
def get_profile():
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
        
        if not user:
            return jsonify({'message': 'المستخدم غير موجود'}), 404
        
        return jsonify({
            'user': {
                'id': user.id,
                'username': user.username,
                'full_name': user.full_name,
                'email': user.email,
                'phone': user.phone,
                'role': user.role,
                'is_active': user.is_active,
                'created_at': user.created_at.isoformat()
            }
        }), 200
        
    except Exception as e:
        return jsonify({'message': f'خطأ في جلب الملف الشخصي: {str(e)}'}), 500

