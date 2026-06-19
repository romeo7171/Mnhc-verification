"""Test script to verify employee addition"""
import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

async def test_add_employee():
    """Add a test employee"""
    
    test_employee = {
        "id": "emp-test-003",
        "slug": "ahmed-ali",
        "full_name": "Ahmed Ali",
        "designation": "Community Health Inspector (CHI)",
        "photo_url": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
        "cnic": "34302-9876543-2",
        "phone": "03111234567",
        "uc": "UC 150, Model Town",
        "district": "Lahore",
        "area": "Johar Town, Lahore",
        "uc_office": "MNHC, Model Town",
        "validity": "30 June 2027",
        "status": "Active",
        "verified": True,
        "created_at": "2025-01-15T12:00:00"
    }
    
    mongo_url = os.environ.get('MONGO_URL')
    db_name = os.environ.get('DB_NAME')
    
    client = AsyncIOMotorClient(mongo_url)
    db = client[db_name]
    
    try:
        # Check if already exists
        existing = await db.employees.find_one({"slug": "ahmed-ali"})
        
        if existing:
            print("⚠️  Test employee already exists, skipping...")
        else:
            await db.employees.insert_one(test_employee)
            print("✅ Test employee 'Ahmed Ali' added successfully!")
            print(f"   Profile URL: https://hr-connect-41.preview.emergentagent.com/employee/ahmed-ali")
        
        # Verify total count
        count = await db.employees.count_documents({})
        print(f"\n📊 Total employees in database: {count}")
        
    finally:
        client.close()

if __name__ == "__main__":
    asyncio.run(test_add_employee())
