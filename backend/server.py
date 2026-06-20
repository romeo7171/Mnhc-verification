from fastapi import FastAPI, APIRouter, HTTPException, File, UploadFile
from fastapi.responses import FileResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import shutil
import secrets
import mimetypes
import base64

# Initialize mimetypes
mimetypes.init()

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Create uploads directory
UPLOAD_DIR = ROOT_DIR / 'uploads'
UPLOAD_DIR.mkdir(exist_ok=True)

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# IMPORTANT: Add CORS middleware FIRST before any routes
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Initialize database indexes on startup
async def init_db():
    """Initialize database indexes for performance"""
    try:
        # Create indexes for better query performance
        await db.employees.create_index("slug", unique=True)
        await db.employees.create_index("created_at")
        await db.employees.create_index("full_name")
        await db.employees.create_index("status")
        logger.info("Database indexes created successfully")
    except Exception as e:
        logger.warning(f"Index creation warning (may already exist): {e}")


# Define Models
class Employee(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    slug: str  # Secure UUID-based slug
    full_name: str
    designation: str
    photo_url: str
    cnic: str
    phone: str
    uc: str
    district: str
    area: str
    uc_office: str
    validity: str
    status: str = "Active"
    verified: bool = True
    employee_id: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class EmployeeCreate(BaseModel):
    full_name: str
    designation: str
    photo_url: str
    cnic: str
    phone: str
    uc: str
    district: str
    area: str
    uc_office: str
    validity: str
    status: str = "Active"
    verified: bool = True
    employee_id: Optional[str] = None

class EmployeeUpdate(BaseModel):
    full_name: Optional[str] = None
    designation: Optional[str] = None
    photo_url: Optional[str] = None
    cnic: Optional[str] = None
    phone: Optional[str] = None
    uc: Optional[str] = None
    district: Optional[str] = None
    area: Optional[str] = None
    uc_office: Optional[str] = None
    validity: Optional[str] = None
    status: Optional[str] = None
    verified: Optional[bool] = None
    employee_id: Optional[str] = None

class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Community Health Inspector API"}

# Image upload endpoint - NOW WITH BASE64 EMBEDDING IN RESPONSE
@api_router.post("/upload-image")
async def upload_image(file: UploadFile = File(...)):
    """Upload employee image and return full accessible URL"""
    try:
        # Validate file
        if not file.content_type.startswith('image/'):
            raise HTTPException(status_code=400, detail="File must be an image")
        
        # Generate unique filename
        file_extension = Path(file.filename).suffix.lower()
        if file_extension not in ['.jpg', '.jpeg', '.png', '.webp']:
            raise HTTPException(status_code=400, detail="Only JPG, PNG, and WEBP images allowed")
        
        unique_filename = f"{secrets.token_hex(16)}{file_extension}"
        file_path = UPLOAD_DIR / unique_filename
        
        # Save file
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
        
        # Read file and create base64 data URL as fallback
        with open(file_path, "rb") as img_file:
            img_data = img_file.read()
            base64_data = base64.b64encode(img_data).decode()
            mime_type = file.content_type
            data_url = f"data:{mime_type};base64,{base64_data}"
        
        # Return BOTH server URL and base64 data URL
        server_url = f"/api/uploads/{unique_filename}"
        
        logger.info(f"Image uploaded successfully: {unique_filename}")
        
        return {
            "url": server_url,
            "data_url": data_url,  # Base64 fallback that always works
            "filename": unique_filename,
            "size": len(img_data)
        }
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Upload error: {e}")
        raise HTTPException(status_code=500, detail=f"Upload failed: {str(e)}")

# Serve uploaded images through API router
@api_router.get("/uploads/{filename}")
async def serve_uploaded_file(filename: str):
    """Serve uploaded images with correct content type"""
    file_path = UPLOAD_DIR / filename
    
    if not file_path.exists():
        raise HTTPException(status_code=404, detail="File not found")
    
    # Get MIME type
    mime_type, _ = mimetypes.guess_type(str(file_path))
    if mime_type is None:
        mime_type = "image/jpeg"  # Default to JPEG
    
    return FileResponse(file_path, media_type=mime_type)

# Employee routes
@api_router.get("/employees", response_model=List[Employee])
async def get_all_employees(skip: int = 0, limit: int = 1000):
    """Get all employees with pagination support"""
    try:
        employees = await db.employees.find(
            {}, 
            {"_id": 0}
        ).sort("created_at", -1).skip(skip).limit(limit).to_list(limit)
        
        for emp in employees:
            if isinstance(emp.get('created_at'), str):
                emp['created_at'] = datetime.fromisoformat(emp['created_at'])
        
        return employees
    except Exception as e:
        logger.error(f"Error fetching employees: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/employees/{slug}", response_model=Employee)
async def get_employee_by_slug(slug: str):
    """Get a single employee by their slug for profile page"""
    employee = await db.employees.find_one({"slug": slug}, {"_id": 0})
    
    if not employee:
        raise HTTPException(status_code=404, detail="Employee not found")
    
    if isinstance(employee.get('created_at'), str):
        employee['created_at'] = datetime.fromisoformat(employee['created_at'])
    
    return employee

@api_router.post("/employees", response_model=Employee)
async def create_employee(input: EmployeeCreate):
    """Create a new employee with secure UUID slug"""
    try:
        # Generate secure UUID-based slug (guaranteed unique)
        secure_slug = secrets.token_urlsafe(16)
        
        # Double-check for uniqueness (extremely rare collision)
        max_retries = 5
        for _ in range(max_retries):
            existing = await db.employees.find_one({"slug": secure_slug})
            if not existing:
                break
            secure_slug = secrets.token_urlsafe(16)
        
        employee_dict = input.model_dump()
        employee_dict['slug'] = secure_slug
        employee_obj = Employee(**employee_dict)
        
        doc = employee_obj.model_dump()
        doc['created_at'] = doc['created_at'].isoformat()
        
        await db.employees.insert_one(doc)
        
        logger.info(f"Employee created successfully: {employee_obj.full_name} (slug: {secure_slug})")
        return employee_obj
        
    except Exception as e:
        logger.error(f"Error creating employee: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to create employee: {str(e)}")

@api_router.put("/employees/{slug}", response_model=Employee)
async def update_employee(slug: str, input: EmployeeUpdate):
    """Update an existing employee"""
    try:
        # Check if employee exists
        existing = await db.employees.find_one({"slug": slug})
        if not existing:
            raise HTTPException(status_code=404, detail="Employee not found")
        
        # Update only provided fields
        update_data = {k: v for k, v in input.model_dump().items() if v is not None}
        
        if update_data:
            await db.employees.update_one({"slug": slug}, {"$set": update_data})
            logger.info(f"Employee updated: {slug}")
        
        # Return updated employee
        updated = await db.employees.find_one({"slug": slug}, {"_id": 0})
        if isinstance(updated.get('created_at'), str):
            updated['created_at'] = datetime.fromisoformat(updated['created_at'])
        
        return Employee(**updated)
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating employee: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to update employee: {str(e)}")

@api_router.delete("/employees/{slug}")
async def delete_employee(slug: str):
    """Delete an employee"""
    result = await db.employees.delete_one({"slug": slug})
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Employee not found")
    
    logger.info(f"Employee deleted: {slug}")
    return {"message": "Employee deleted successfully", "slug": slug}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks

# Include the router in the main app
app.include_router(api_router)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def startup_event():
    """Initialize database on startup"""
    await init_db()

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()