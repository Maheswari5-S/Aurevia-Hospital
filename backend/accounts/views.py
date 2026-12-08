from django.contrib.auth.models import User
from django.contrib.auth import authenticate
from django.core.validators import validate_email
from django.core.exceptions import ValidationError
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.authtoken.models import Token


@api_view(['POST'])
@permission_classes([AllowAny])
def signup(request):
    name = request.data.get('name', '').strip()
    email = request.data.get('email', '').strip().lower()
    password = request.data.get('password', '')

    if not name or not email or not password:
        return Response({'message': 'All fields are required'}, status=400)

    try:
        validate_email(email)
    except ValidationError:
        return Response({'message': 'Invalid email address'}, status=400)

    if len(password) < 8:
        return Response({'message': 'Minimum 8 characters required'}, status=400)

    if User.objects.filter(username=email).exists():
        return Response({'message': 'Email already registered'}, status=400)

    User.objects.create_user(
        username=email,
        email=email,
        first_name=name,
        password=password
    )

    return Response({'message': 'Signup successful'}, status=201)


@api_view(['POST'])
@permission_classes([AllowAny])
def login(request):
    email = request.data.get('email', '').strip().lower()
    password = request.data.get('password', '')

    user = authenticate(username=email, password=password)

    if user is None:
        return Response({'message': 'Invalid email or password'}, status=401)

    token, created = Token.objects.get_or_create(user=user)

    return Response({
        'message': 'Login successful',
        'token': token.key,
        'name': user.first_name
    })


from .models import Patient, Visit
from rest_framework.permissions import IsAuthenticated
import re


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def visit(request):
    patient_id = request.data.get('patient_id')
    visitor_name = request.data.get('visitor_name', '').strip()
    phone = request.data.get('phone', '')

    if not visitor_name or not re.fullmatch(r'[0-9]{10}', phone):
        return Response({
            'message': 'Enter valid name and 10 digit phone number'
        }, status=400)

    patient = Patient.objects.filter(id=patient_id).first()

    if patient is None:
        return Response({
            'message': 'Patient not found'
        }, status=404)

    if patient.status == 'Discharged':
        return Response({
            'message': 'Patient already discharged'
        }, status=400)

    Visit.objects.create(
        user=request.user,
        patient=patient,
        visitor_name=visitor_name,
        phone=phone
    )

    return Response({
        'message': 'Your visiting request submitted successfully'
    }, status=201)


from .models import Doctor

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def doctors(request):
    data = list(Doctor.objects.all().values())
    return Response(data)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def patients(request):
    data = list(Patient.objects.all().values())
    return Response(data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def stats(request):
    return Response({
        "total_patients": Patient.objects.count(),
        "total_doctors": Doctor.objects.count(),
        "admitted": Patient.objects.filter(status="Admitted").count(),
        "discharged": Patient.objects.filter(status="Discharged").count()
    })
