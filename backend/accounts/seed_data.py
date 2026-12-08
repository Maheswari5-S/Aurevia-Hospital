from accounts.models import Patient

names = [
    "Ravi",
    "Priya",
    "Mohan",
    "Anu",
    "Aashi",
    "Gowtham",
    "Karthik",
    "Divya",
    "Suresh",
    "Meena",
    "Arun",
    "Kavya",
    "Vijay",
    "Nandhini",
    "Prakash"
]

for i, name in enumerate(names, start=1):

    Patient.objects.update_or_create(
        id=i,
        defaults={
            "name": name,
            "room_number": 100 + i,
            "image": f"/images/patient{i}.jpg",
            "status": "Discharged" if i in [4, 6, 11] else "Admitted"
        }
    )

print("15 patients added successfully")


from accounts.models import Doctor

doctors = [
    ("Dr. Arjun Kumar", "Cardiologist"),
    ("Dr. Priya Sharma", "Neurologist"),
    ("Dr. Rahul Menon", "Orthopaedic Surgeon"),
    ("Dr. Ananya Ravi", "Dermatologist"),
    ("Dr. Vikram Raj", "General Physician"),
    ("Dr. Meera Krishna", "Gynaecologist")
]

for i, (name, specialization) in enumerate(doctors, start=1):

    Doctor.objects.update_or_create(
        id=i,
        defaults={
            "name": name,
            "specialization": specialization,
            "image": f"/images/doctor{i}.jpg"
        }
    )

print("6 doctors added successfully")