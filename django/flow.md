# Setup
django-admin startproject myproject
cd myproject

python manage.py startapp myapp

# Register App

Open settings.py
INSTALLED_APPS = [
    ...
    'myapp',
]

# Create View (like controller in Express)

Open myapp/views.py

from django.http import JsonResponse

def get_data(request):
    return JsonResponse({
        "message": "Hello from Django",
        "status": "success"
    })
# Create Model (Student)

Open myapp/models.py

from django.db import models

class Student(models.Model):
    name = models.CharField(max_length=100)
    roll_number = models.IntegerField()
    email = models.EmailField()
    date_of_birth = models.DateField()
    marks = models.FloatField()

# Run Migrations (VERY IMPORTANT)
python manage.py makemigrations
python manage.py migrate

# Update View to Fetch Data

Open myapp/views.py

from django.http import JsonResponse
from .models import Student

def get_data(request):
    students = Student.objects.all()

    data = []
    for s in students:
        data.append({
            "name": s.name,
            "roll_number": s.roll_number,
            "email": s.email,
            "date_of_birth": str(s.date_of_birth),
            "marks": s.marks
        })

    return JsonResponse(data, safe=False)