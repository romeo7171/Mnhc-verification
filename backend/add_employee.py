#!/usr/bin/env python3
"""
Quick script to add a new employee to the database.
Usage: python add_employee.py
"""

import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv
from pathlib import Path
from datetime import datetime

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')


def create_slug(full_name):
    """Convert full name to URL-friendly slug"""
    return full_name.lower().replace(" ", "-").replace(".", "")


async def add_employee():
    """Interactive script to add a new employee"""
    
    print("\n" + "="*60)
    print("🆕 Add New Employee - CHI Profile System")
    print("="*60 + "\n")
    
    # Get employee details
    full_name = input("Full Name: ").strip()
    if not full_name:
        print("❌ Name is required!")
        return
    
    # Auto-generate slug
    slug = create_slug(full_name)
    print(f"Auto-generated slug: {slug}")
    custom_slug = input(f"Press Enter to use '{slug}' or type custom slug: ").strip()
    if custom_slug:
        slug = custom_slug
    
    designation = input("Designation (e.g., Community Health Inspector (CHI)): ").strip() or "Community Health Inspector (CHI)"
    photo_url = input("Photo URL: ").strip() or "https://via.placeholder.com/400"
    cnic = input("CNIC (e.g., 12345-1234567-1): ").strip() or "00000-0000000-0"
    phone = input("Phone (e.g., 03001234567): ").strip() or "03000000000"
    uc = input("Union Council (e.g., UC 149, Raiwind): ").strip() or "UC 149, Raiwind"
    district = input("District (e.g., Lahore): ").strip() or "Lahore"
    area = input("Area (e.g., Model Town, Raiwind): ").strip() or "Raiwind"
    uc_office = input("UC Office (e.g., MNHC, Raiwind): ").strip() or "MNHC, Raiwind"
    validity = input("Validity (e.g., 31 March 2027): ").strip() or "31 December 2027"
    status = input("Status (Active/Inactive, default: Active): ").strip() or "Active"
    
    # Create employee document
    employee = {
        "id": f"emp-{slug}",
        "slug": slug,
        "full_name": full_name,
        "designation": designation,
        "photo_url": photo_url,
        "cnic": cnic,
        "phone": phone,
        "uc": uc,
        "district": district,
        "area": area,
        "uc_office": uc_office,
        "validity": validity,
        "status": status,
        "verified": True,
        "created_at": datetime.now().isoformat()
    }
    
    # Confirm details
    print("\n" + "-"*60)
    print("📋 Employee Details:")
    print("-"*60)
    for key, value in employee.items():
        if key not in ['id', 'created_at']:
            print(f"  {key.replace('_', ' ').title()}: {value}")
    print("-"*60)
    
    confirm = input("\n✅ Add this employee? (yes/no): ").strip().lower()
    if confirm not in ['yes', 'y']:
        print("❌ Cancelled!")
        return
    
    # Connect to database
    mongo_url = os.environ.get('MONGO_URL')
    db_name = os.environ.get('DB_NAME')
    
    if not mongo_url or not db_name:
        print("❌ Error: Database configuration not found!")
        return
    
    print("\n🔗 Connecting to database...")
    client = AsyncIOMotorClient(mongo_url)
    db = client[db_name]
    
    try:
        # Check if slug already exists
        existing = await db.employees.find_one({"slug": slug})
        if existing:
            print(f"❌ Error: Employee with slug '{slug}' already exists!")
            return
        
        # Insert employee
        await db.employees.insert_one(employee)
        
        print("\n✅ Employee added successfully!")
        print("\n📍 Profile URL:")
        print(f"   https://hr-connect-41.preview.emergentagent.com/employee/{slug}")
        print("\n💡 Use this URL to generate QR code for the employee card.")
        
    except Exception as e:
        print(f"❌ Error adding employee: {e}")
    finally:
        client.close()


if __name__ == "__main__":
    try:
        asyncio.run(add_employee())
    except KeyboardInterrupt:
        print("\n\n❌ Cancelled by user!")
    except Exception as e:
        print(f"\n❌ Error: {e}")
