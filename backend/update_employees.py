"""
Update employees with correct details from ID cards
"""

import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Updated employee data based on ID cards
EMPLOYEES_UPDATE = [
    {
        "slug": "umme-habiba",
        "update": {
            "id": "emp-001",
            "slug": "umme-habiba",
            "full_name": "Umme Habiba",
            "designation": "Community Health Inspector (CHI)",
            "photo_url": "https://customer-assets.emergentagent.com/job_hr-connect-41/artifacts/wf3bma4r_file_00000000c470720ba9f33d76fa7cced3.png",
            "cnic": "34302-0374150-6",
            "phone": "03091066902",
            "uc": "UC 149, Raiwind",
            "district": "Lahore",
            "area": "Maku Wali Jhalar, Raiwind",
            "uc_office": "MNHC, Raiwind",
            "validity": "31 March 2027",
            "status": "Active",
            "verified": True,
            "employee_id": "CHI-149-25-0001",
            "created_at": "2025-01-15T10:00:00"
        }
    },
    {
        "slug": "ayesha-shahzadi",
        "update": {
            "id": "emp-002",
            "slug": "ayesha-shahzadi",
            "full_name": "Ayesha Shahzadi",
            "designation": "Community Health Inspector (LHV)",
            "photo_url": "https://customer-assets.emergentagent.com/job_hr-connect-41/artifacts/pr06jsqo_Screenshot_20260618-215636_1.jpg",
            "cnic": "35202-8729740-0",
            "phone": "03284460372",
            "uc": "UC 149, Raiwind",
            "district": "Lahore",
            "area": "Waris Shah Colony, Baba Bhar Shah Wali Gali Near Masjid Khizra Manga Road, Raiwind",
            "uc_office": "MNHC, Raiwind",
            "validity": "31 December 2026",
            "status": "Active",
            "verified": True,
            "employee_id": "CHI-149-25-0002",
            "created_at": "2025-01-15T10:00:00"
        }
    }
]

async def update_employees():
    """Update employees with correct details"""
    
    mongo_url = os.environ.get('MONGO_URL')
    db_name = os.environ.get('DB_NAME')
    
    if not mongo_url or not db_name:
        print("❌ Error: MONGO_URL or DB_NAME not found")
        return
    
    print("🔗 Connecting to MongoDB...")
    client = AsyncIOMotorClient(mongo_url)
    db = client[db_name]
    
    try:
        for emp_data in EMPLOYEES_UPDATE:
            slug = emp_data["slug"]
            update_data = emp_data["update"]
            
            print(f"\n📝 Updating {update_data['full_name']}...")
            
            result = await db.employees.update_one(
                {"slug": slug},
                {"$set": update_data},
                upsert=True
            )
            
            if result.matched_count > 0:
                print(f"   ✅ Updated existing employee")
            else:
                print(f"   ✅ Created new employee")
            
            print(f"   📍 Profile URL: https://hr-connect-41.preview.emergentagent.com/employee/{slug}")
            print(f"   👤 Employee ID: {update_data['employee_id']}")
            print(f"   📱 Phone: {update_data['phone']}")
        
        # Remove test employee Ahmed Ali
        print(f"\n🗑️  Removing test employee Ahmed Ali...")
        await db.employees.delete_one({"slug": "ahmed-ali"})
        
        # Verify count
        count = await db.employees.count_documents({})
        print(f"\n✅ Update complete! Total employees: {count}")
        
    except Exception as e:
        print(f"❌ Error: {e}")
    finally:
        client.close()

if __name__ == "__main__":
    print("="*60)
    print("🔄 Updating Employee Data")
    print("="*60)
    asyncio.run(update_employees())
