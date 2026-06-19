"""
Bulk Employee Import Script
Use this to add multiple employees at once from CSV or list
"""

import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv
from pathlib import Path
import secrets
from datetime import datetime

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Sample bulk employee data
BULK_EMPLOYEES = [
    {
        "full_name": "Ahmed Khan",
        "designation": "Community Health Inspector (CHI)",
        "cnic": "12345-1234567-1",
        "phone": "03001234567",
        "uc": "UC 149, Raiwind",
        "district": "Lahore",
        "area": "Model Town, Lahore",
        "uc_office": "MNHC, Raiwind",
        "validity": "31 December 2027",
        "status": "Active",
        "verified": True
    },
    # Add more employees here as needed
]

async def bulk_add_employees(employees_data, photo_url="https://ui-avatars.com/api/?name=Employee&size=200&background=10b981&color=fff&bold=true"):
    """
    Bulk add employees to database
    
    Args:
        employees_data: List of employee dictionaries
        photo_url: Default photo URL if not provided
    """
    
    mongo_url = os.environ.get('MONGO_URL')
    db_name = os.environ.get('DB_NAME')
    
    if not mongo_url or not db_name:
        print("❌ Error: Database configuration not found")
        return
    
    print("🔗 Connecting to MongoDB...")
    client = AsyncIOMotorClient(mongo_url)
    db = client[db_name]
    
    try:
        total = len(employees_data)
        success_count = 0
        error_count = 0
        
        print(f"\n📊 Starting bulk import of {total} employees...")
        print("=" * 60)
        
        for i, emp_data in enumerate(employees_data, 1):
            try:
                # Generate secure slug
                secure_slug = secrets.token_urlsafe(16)
                
                # Prepare employee document
                employee = {
                    "id": f"emp-{secure_slug}",
                    "slug": secure_slug,
                    "full_name": emp_data["full_name"],
                    "designation": emp_data.get("designation", "Community Health Inspector (CHI)"),
                    "photo_url": emp_data.get("photo_url", photo_url),
                    "cnic": emp_data["cnic"],
                    "phone": emp_data["phone"],
                    "uc": emp_data.get("uc", "UC 149, Raiwind"),
                    "district": emp_data.get("district", "Lahore"),
                    "area": emp_data["area"],
                    "uc_office": emp_data.get("uc_office", "MNHC, Raiwind"),
                    "validity": emp_data.get("validity", "31 December 2027"),
                    "status": emp_data.get("status", "Active"),
                    "verified": emp_data.get("verified", True),
                    "employee_id": emp_data.get("employee_id", ""),
                    "created_at": datetime.utcnow().isoformat()
                }
                
                # Insert to database
                await db.employees.insert_one(employee)
                
                success_count += 1
                print(f"✅ [{i}/{total}] {employee['full_name']} - Added successfully")
                print(f"   Profile URL: https://hr-connect-41.preview.emergentagent.com/employee/{secure_slug}")
                
            except Exception as e:
                error_count += 1
                print(f"❌ [{i}/{total}] {emp_data.get('full_name', 'Unknown')} - Error: {e}")
        
        print("\n" + "=" * 60)
        print(f"📊 Bulk Import Complete!")
        print(f"   ✅ Success: {success_count}")
        print(f"   ❌ Errors: {error_count}")
        print(f"   📈 Total: {total}")
        
        # Get total count in database
        total_in_db = await db.employees.count_documents({})
        print(f"\n💾 Total employees in database: {total_in_db}")
        
    except Exception as e:
        print(f"❌ Bulk import error: {e}")
    finally:
        client.close()

async def generate_sample_employees(count=100):
    """Generate sample employees for testing"""
    
    sample_employees = []
    
    for i in range(1, count + 1):
        emp = {
            "full_name": f"Test Employee {i}",
            "designation": "Community Health Inspector (CHI)" if i % 2 == 0 else "Community Health Inspector (LHV)",
            "cnic": f"34302-{str(i).zfill(7)}-{i % 10}",
            "phone": f"0300{str(i).zfill(7)}",
            "uc": f"UC {149 + (i % 10)}, Raiwind",
            "district": "Lahore",
            "area": f"Area {i}, Raiwind",
            "uc_office": "MNHC, Raiwind",
            "validity": "31 December 2027",
            "status": "Active" if i % 10 != 0 else "Inactive",
            "verified": True
        }
        sample_employees.append(emp)
    
    return sample_employees

if __name__ == "__main__":
    import sys
    
    print("=" * 60)
    print("🚀 CHI Bulk Employee Import Tool")
    print("=" * 60)
    
    # Check command line arguments
    if len(sys.argv) > 1:
        try:
            count = int(sys.argv[1])
            print(f"\n📝 Generating {count} sample employees for testing...")
            employees = asyncio.run(generate_sample_employees(count))
            asyncio.run(bulk_add_employees(employees))
        except ValueError:
            print("❌ Error: Please provide a valid number")
            print("Usage: python bulk_add_employees.py <number_of_employees>")
    else:
        # Use predefined list
        print(f"\n📝 Adding {len(BULK_EMPLOYEES)} employees from predefined list...")
        asyncio.run(bulk_add_employees(BULK_EMPLOYEES))
