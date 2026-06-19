"""
Seed script to add sample employees to the database.
Run this script to populate the database with initial employee data.

Usage: python seed_employees.py
"""

import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Sample employee data matching the design
SAMPLE_EMPLOYEES = [
    {
        "id": "emp-001",
        "slug": "umme-habiba",
        "full_name": "Umme Habiba",
        "designation": "Community Health Inspector (CHI)",
        "photo_url": "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=400&fit=crop",
        "cnic": "34302-0374159-6",
        "phone": "03091066902",
        "uc": "UC 149, Raiwind",
        "district": "Lahore",
        "area": "Bismillah Scheme, Raiwind",
        "uc_office": "MNHC, Raiwind",
        "validity": "31 March 2027",
        "status": "Active",
        "verified": True,
        "created_at": "2025-01-15T10:00:00"
    },
    {
        "id": "emp-002",
        "slug": "ayesha-shahzadi",
        "full_name": "Ayesha Shahzadi",
        "designation": "Community Health Inspector (LHV)",
        "photo_url": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
        "cnic": "34302-1234567-8",
        "phone": "03001234567",
        "uc": "UC 149, Raiwind",
        "district": "Lahore",
        "area": "Model Town, Raiwind",
        "uc_office": "MNHC, Raiwind",
        "validity": "31 December 2026",
        "status": "Active",
        "verified": True,
        "created_at": "2025-01-15T10:00:00"
    }
]

async def seed_database():
    """Seed the database with sample employee data"""
    mongo_url = os.environ.get('MONGO_URL')
    db_name = os.environ.get('DB_NAME')
    
    if not mongo_url or not db_name:
        print("❌ Error: MONGO_URL or DB_NAME not found in environment variables")
        return
    
    print(f"🔗 Connecting to MongoDB...")
    client = AsyncIOMotorClient(mongo_url)
    db = client[db_name]
    
    try:
        # Clear existing employees (optional - comment out if you want to keep existing data)
        print(f"🗑️  Clearing existing employees...")
        await db.employees.delete_many({})
        
        # Insert sample employees
        print(f"➕ Adding {len(SAMPLE_EMPLOYEES)} sample employees...")
        result = await db.employees.insert_many(SAMPLE_EMPLOYEES)
        
        print(f"✅ Successfully added {len(result.inserted_ids)} employees!")
        
        # Display added employees
        print("\n📋 Added Employees:")
        for emp in SAMPLE_EMPLOYEES:
            print(f"   • {emp['full_name']} ({emp['designation']})")
            print(f"     URL: /employee/{emp['slug']}")
        
        print(f"\n✨ Database seeding completed successfully!")
        
    except Exception as e:
        print(f"❌ Error seeding database: {e}")
    finally:
        client.close()

if __name__ == "__main__":
    print("=" * 60)
    print("🌱 CHI Employee Database Seeding Script")
    print("=" * 60)
    asyncio.run(seed_database())
