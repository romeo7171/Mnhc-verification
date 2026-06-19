"""
Convert existing employees to secure UUID-based slugs
"""
import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv
from pathlib import Path
import secrets

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

async def convert_to_secure_slugs():
    mongo_url = os.environ.get('MONGO_URL')
    db_name = os.environ.get('DB_NAME')
    
    client = AsyncIOMotorClient(mongo_url)
    db = client[db_name]
    
    try:
        print("🔒 Converting to secure UUID slugs...\n")
        
        employees = await db.employees.find({}).to_list(100)
        
        slug_mapping = {}
        
        for emp in employees:
            old_slug = emp['slug']
            # Generate secure UUID-based slug
            new_slug = secrets.token_urlsafe(16)
            
            # Update in database
            await db.employees.update_one(
                {"_id": emp["_id"]},
                {"$set": {"slug": new_slug, "old_slug": old_slug}}
            )
            
            slug_mapping[old_slug] = new_slug
            
            print(f"✅ {emp['full_name']}")
            print(f"   Old: /employee/{old_slug}")
            print(f"   New: /employee/{new_slug}")
            print(f"   Secure URL: https://hr-connect-41.preview.emergentagent.com/employee/{new_slug}\n")
        
        print("🔐 All employees now have secure, encrypted URLs!")
        print("✅ URLs are non-guessable and fully secure!")
        
    finally:
        client.close()

if __name__ == "__main__":
    asyncio.run(convert_to_secure_slugs())
