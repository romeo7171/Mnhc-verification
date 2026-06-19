# CHI Employee Profile System - User Guide

## Overview (خلاصہ)
Yeh system multiple employees ke liye alag-alag profile pages banata hai. Har employee ka apna unique URL hota hai jo QR code mein use ho sakta hai.

## Current Employees (Mojuda Employees)

1. **Umme Habiba**
   - Profile URL: `https://hr-connect-41.preview.emergentagent.com/employee/umme-habiba`
   - Designation: Community Health Inspector (CHI)
   
2. **Ayesha Shahzadi**
   - Profile URL: `https://hr-connect-41.preview.emergentagent.com/employee/ayesha-shahzadi`
   - Designation: Community Health Inspector (LHV)

## How to Add New Employee (Naya Employee Kaise Add Karein)

### Method 1: Using API (API se)

Backend API endpoint pe POST request bhejein:

```bash
curl -X POST https://hr-connect-41.preview.emergentagent.com/api/employees \
  -H "Content-Type: application/json" \
  -d '{
    "slug": "employee-name",
    "full_name": "Full Name",
    "designation": "Community Health Inspector (CHI)",
    "photo_url": "https://example.com/photo.jpg",
    "cnic": "12345-1234567-1",
    "phone": "03001234567",
    "uc": "UC 149, Raiwind",
    "district": "Lahore",
    "area": "Area Name",
    "uc_office": "MNHC, Raiwind",
    "validity": "31 March 2027",
    "status": "Active",
    "verified": true
  }'
```

**Important Fields:**
- `slug`: URL-friendly identifier (use lowercase, hyphens instead of spaces)
  - Example: "umme-habiba", "ayesha-shahzadi"
- `full_name`: Employee ka pura naam
- `photo_url`: Employee ki photo ka URL
- `cnic`: Employee ka CNIC number
- `phone`: Phone number
- Other fields as required

### Method 2: Edit Seed File (Seed File Edit Karke)

1. File open karein: `/app/backend/seed_employees.py`

2. `SAMPLE_EMPLOYEES` list mein naya employee add karein:

```python
{
    "id": "emp-003",  # Unique ID
    "slug": "employee-name",  # URL ke liye (lowercase, no spaces)
    "full_name": "Employee Full Name",
    "designation": "Community Health Inspector (CHI)",
    "photo_url": "https://example.com/photo.jpg",
    "cnic": "12345-1234567-1",
    "phone": "03001234567",
    "uc": "UC 149, Raiwind",
    "district": "Lahore",
    "area": "Area Name",
    "uc_office": "MNHC, Raiwind",
    "validity": "31 March 2027",
    "status": "Active",
    "verified": True,
    "created_at": "2025-01-15T10:00:00"
}
```

3. Script run karein:
```bash
cd /app/backend
python seed_employees.py
```

## How Employee URLs Work (URLs Kaise Kaam Karte Hain)

### URL Structure:
```
https://hr-connect-41.preview.emergentagent.com/employee/{slug}
```

### Examples:
- Slug: `umme-habiba` → URL: `/employee/umme-habiba`
- Slug: `ayesha-shahzadi` → URL: `/employee/ayesha-shahzadi`
- Slug: `ahmed-ali` → URL: `/employee/ahmed-ali`

### Creating Slug from Name:
1. Name ko lowercase mein convert karein
2. Spaces ko hyphens (-) se replace karein
3. Special characters remove karein

**Examples:**
- "Umme Habiba" → "umme-habiba"
- "Ahmed Ali Khan" → "ahmed-ali-khan"
- "Fatima Zahra" → "fatima-zahra"

## Generating QR Codes (QR Codes Kaise Banayein)

Har employee ke unique URL ko QR code mein convert karein:

### Online QR Code Generators:
1. **QR Code Generator** (https://www.qr-code-generator.com/)
   - URL enter karein
   - QR code download karein
   - Print karke card pe lagayein

2. **QR Code Monkey** (https://www.qrcode-monkey.com/)
   - URL paste karein
   - Customize karein (colors, logo)
   - Download high-quality QR code

3. **Google QR Code Generator**
   - Google search: "QR code generator"
   - URL enter karein
   - Download karein

### Example URLs for QR Codes:
```
Umme Habiba:
https://hr-connect-41.preview.emergentagent.com/employee/umme-habiba

Ayesha Shahzadi:
https://hr-connect-41.preview.emergentagent.com/employee/ayesha-shahzadi
```

## Photo URLs (Tasveer ke URLs)

Professional employee photos ke liye yeh free image sources use kar sakte hain:

1. **Unsplash**: https://unsplash.com/
2. **Pexels**: https://www.pexels.com/
3. **Your own server**: Upload photos aur direct URL use karein

**Photo Requirements:**
- Size: 400x400 pixels (recommended)
- Format: JPG, PNG
- Professional appearance
- Clear face visibility

## Checking Existing Employees (Mojuda Employees Dekhein)

### View All Employees:
```bash
curl https://hr-connect-41.preview.emergentagent.com/api/employees
```

### View Specific Employee:
```bash
curl https://hr-connect-41.preview.emergentagent.com/api/employees/{slug}
```

## Pages Overview (Pages ki Maloomat)

### 1. Employee Directory (`/`)
- Sab employees ki list
- Cards with photos, names, designations
- Click to view full profile
- URL: `https://hr-connect-41.preview.emergentagent.com/`

### 2. Employee Profile (`/employee/{slug}`)
- Individual employee ka detailed profile
- Complete verification information
- All employee details
- QR code scanner yahaan se kholega
- URL Example: `https://hr-connect-41.preview.emergentagent.com/employee/umme-habiba`

## Important Notes (Zaroori Baatein)

1. **Unique Slug**: Har employee ka slug unique hona chahiye
2. **Photo URL**: Photo URL valid aur accessible hona chahiye
3. **QR Code**: Unique URL ko QR code mein convert karein
4. **Testing**: Naya employee add karne ke baad URL browser mein test karein
5. **Status**: Status "Active" ya "Inactive" ho sakta hai

## Troubleshooting (Masail ka Hal)

### Employee nahi dikh raha?
```bash
# Backend restart karein
sudo supervisorctl restart backend

# Database check karein
cd /app/backend
python -c "from motor.motor_asyncio import AsyncIOMotorClient; import asyncio; import os; from dotenv import load_dotenv; load_dotenv(); client = AsyncIOMotorClient(os.environ['MONGO_URL']); print(asyncio.run(client[os.environ['DB_NAME']].employees.count_documents({})))"
```

### Profile page nahi khul raha?
1. Slug sahi hai ya nahi check karein
2. Browser cache clear karein
3. URL directly browser mein try karein

## Support

Kisi bhi masle ke liye backend logs check karein:
```bash
tail -f /var/log/supervisor/backend.*.log
```

---

**System Status:**
- Backend: ✅ Running
- Frontend: ✅ Running  
- Database: ✅ Connected
- APIs: ✅ Working

**Deployment URL:** https://hr-connect-41.preview.emergentagent.com
