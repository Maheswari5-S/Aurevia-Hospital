

from django.db import models
from django.contrib.auth.models import User


class Doctor(models.Model):
    name = models.CharField(max_length=100)
    specialization = models.CharField(max_length=100)
    image = models.CharField(max_length=255)

    def __str__(self):
        return self.name


class Patient(models.Model):
    name = models.CharField(max_length=100)
    room_number = models.IntegerField()
    image = models.CharField(max_length=255)
    status = models.CharField(
        max_length=20,
        choices=[
            ('Admitted', 'Admitted'),
            ('Discharged', 'Discharged')
        ],
        default='Admitted'
    )

    def __str__(self):
        return self.name


class Visit(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    patient = models.ForeignKey(Patient, on_delete=models.CASCADE)
    visitor_name = models.CharField(max_length=100)
    phone = models.CharField(max_length=10)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.visitor_name
