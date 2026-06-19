#!/usr/bin/env python3
"""
Simple script to change employee status
Usage: python change_status.py <employee-slug> <Active|Inactive>
Example: python change_status.py umme-habiba Inactive
"""

import asyncio
import sys
from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

async def change_status(slug, new_status):
    """Change employee status"""
    
    if new_status not in ['Active', 'Inactive']:
        print("❌ Error: Status must be 'Active' or 'Inactive'")
        return
    
    mongo_url = os.environ.get('MONGO_URL')
    db_name = os.environ.get('DB_NAME')
    
    if not mongo_url or not db_name:
        print("❌ Error: Database configuration not found!")
        return
    
    print(f"🔗 Connecting to database...")
    client = AsyncIOMotorClient(mongo_url)
    db = client[db_name]
    
    try:
        # Check if employee exists
        employee = await db.employees.find_one({"slug": slug})
        
        if not employee:
            print(f"❌ Error: Employee with slug '{slug}' not found!")
            print(f"\nAvailable employees:")
            all_employees = await db.employees.find({}, {"slug": 1, "full_name": 1}).to_list(100)
            for emp in all_employees:
                print(f"   • {emp['full_name']} → slug: {emp['slug']}")
            return
        
        # Update status
        result = await db.employees.update_one(
            {"slug": slug},
            {"$set": {"status": new_status}}
        )
        
        if result.modified_count > 0:
            print(f"\n✅ Success!")
            print(f"   Employee: {employee['full_name']}")
            print(f"   Old Status: {employee.get('status', 'Unknown')}")
            print(f"   New Status: {new_status}")
            print(f"\n📍 Profile URL: https://hr-connect-41.preview.emergentagent.com/employee/{slug}")
        else:
            print(f"ℹ️  Status was already '{new_status}'")
        
    except Exception as e:
        print(f"❌ Error: {e}")
    finally:
        client.close()

def main():
    if len(sys.argv) != 3:
        print("Usage: python change_status.py <employee-slug> <Active|Inactive>")
        print("\nExamples:")
        print("  python change_status.py umme-habiba Inactive")
        print("  python change_status.py ayesha-shahzadi Active")
        sys.exit(1)
    
    slug = sys.argv[1]
    status = sys.argv[2]
    
    print("="*60)
    print("🔄 CHI Employee Status Update")
    print("="*60)
    
    asyncio.run(change_status(slug, status))

if __name__ == "__main__":
    main()
