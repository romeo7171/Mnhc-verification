# CHI Employee Management System - Complete Guide

## ✅ Updates Complete:

### **1. Umme Habiba ka Area Updated:**
- **New Area:** Bismillah Scheme, Raiwind ✅
- Profile automatically updated

### **2. Contact Number Added:**
- **Health Department Contact:** 0303-9277291 ✅
- Footer mein visible on all pages

---

## 🆕 EASY EMPLOYEE ADD SYSTEM

### **Method 1: Web Interface (RECOMMENDED) ⭐**

Main ne ek **simple web form** bana diya hai jahan se aap easily naye employees add kar sakte hain!

#### **Access URL:**
```
https://hr-connect-41.preview.emergentagent.com/admin/add-employee
```

#### **Ya Directory page se:**
1. Main page pe jaye: `https://hr-connect-41.preview.emergentagent.com/`
2. **"Add New Employee"** green button pe click karein (top right)
3. Form fill karein aur submit!

#### **Form Fields (Sirf yeh details chahiye):**

**Required Fields:**
1. **Full Name** - e.g., Fatima Khan
2. **Designation** - Dropdown se select (CHI/LHV/MHW)
3. **Photo URL** - Employee ki photo ka link
4. **CNIC** - e.g., 12345-1234567-1
5. **Phone** - e.g., 03001234567
6. **Area** - e.g., Model Town, Raiwind
7. **Union Council** - e.g., UC 149, Raiwind (pre-filled)
8. **District** - e.g., Lahore (pre-filled)
9. **UC Office** - e.g., MNHC, Raiwind (pre-filled)
10. **Validity** - e.g., 31 December 2027 (pre-filled)
11. **Status** - Active/Inactive (dropdown)
12. **Verified** - Checkbox (default checked)

#### **Process:**
1. Form fill karein
2. "Add Employee" button press karein
3. **Automatic:**
   - Employee ka unique URL ban jayega (name se)
   - Profile page ready ho jayega
   - Directory mein add ho jayega
   - QR code ke liye URL mil jayega

---

### **Method 2: API (Advanced Users)**

```bash
curl -X POST https://hr-connect-41.preview.emergentagent.com/api/employees \
  -H "Content-Type: application/json" \
  -d '{
    "slug": "employee-name",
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
    "verified": true
  }'
```

---

## 📸 Photo Upload Guide

### **Option 1: Use Image Hosting Sites**
1. **ImgBB** - https://imgbb.com/
   - Upload photo
   - Copy "Direct Link"
   - Paste in Photo URL field

2. **Imgur** - https://imgur.com/
   - Upload image
   - Right-click → "Copy image address"
   - Paste in form

3. **Postimages** - https://postimages.org/
   - Upload & get direct URL

### **Option 2: Use Existing Assets**
Agar aapne already photos share ki hain messenger mein, to wo URLs use kar sakte hain.

---

## 🔄 Employee Status Change Kaise Karein

### **Method 1: Database Direct Update**

```bash
cd /app/backend
python -c "
import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv

load_dotenv()
async def update_status():
    client = AsyncIOMotorClient(os.environ['MONGO_URL'])
    db = client[os.environ['DB_NAME']]
    
    # Status change
    await db.employees.update_one(
        {'slug': 'employee-slug-here'},  # Change this
        {'\$set': {'status': 'Inactive'}}  # Active ya Inactive
    )
    print('✅ Status updated!')
    client.close()

asyncio.run(update_status())
"
```

### **Method 2: Simple Python Script**

Main ek script bana deta hoon:

```bash
cd /app/backend
python change_status.py employee-slug Active
```

Ya:

```bash
python change_status.py umme-habiba Inactive
```

---

## 📱 QR Code Generation

Har employee ka URL automatically ban jata hai:

**Format:**
```
https://hr-connect-41.preview.emergentagent.com/employee/[employee-name-slug]
```

**Examples:**
- Umme Habiba: `/employee/umme-habiba`
- Ayesha Shahzadi: `/employee/ayesha-shahzadi`
- Fatima Khan: `/employee/fatima-khan`

**QR Code banane ke liye:**
1. https://www.qr-code-generator.com/ pe jaye
2. Employee ka URL paste karein
3. Generate karein aur download karein
4. Print karke card pe lagayein

---

## 🎯 Quick Examples

### **Example 1: New Employee Add**

```
Name: Sara Ahmed
Designation: CHI
Photo: https://example.com/sara.jpg
CNIC: 35202-1234567-8
Phone: 03121234567
Area: Johar Town, Lahore
UC: UC 150, Lahore
District: Lahore

Result: https://hr-connect-41.preview.emergentagent.com/employee/sara-ahmed
```

### **Example 2: Status Change**

```bash
# Active se Inactive
python change_status.py sara-ahmed Inactive

# Inactive se Active
python change_status.py sara-ahmed Active
```

---

## ✨ Features

### **Automatic:**
✅ Unique URL generation from name  
✅ Slug creation (spaces → hyphens)  
✅ Directory mein automatic addition  
✅ Professional profile page ready  
✅ Mobile responsive  
✅ Government standard design  

### **Editable:**
✅ Status (Active/Inactive)  
✅ All employee details  
✅ Verification status  
✅ Photos  

---

## 🔗 Important URLs

### **Main Pages:**
- **Directory:** https://hr-connect-41.preview.emergentagent.com/
- **Add Employee:** https://hr-connect-41.preview.emergentagent.com/admin/add-employee
- **API Endpoint:** https://hr-connect-41.preview.emergentagent.com/api/employees

### **Current Employees:**
- Umme Habiba: `/employee/umme-habiba` ✅ (Area Updated: Bismillah Scheme, Raiwind)
- Ayesha Shahzadi: `/employee/ayesha-shahzadi` ✅

---

## 📞 Contact Information Updated

**Health Department:**
- Phone: **0303-9277291** ✅
- Website: pshealthpunjab.gov.pk
- Email: info@pshealthpunjab.gov.pk

---

## 🎨 Professional Design Features

✅ Punjab Government official logo  
✅ Urdu/English bilingual  
✅ Government color scheme  
✅ Official verification badges  
✅ Professional borders & shadows  
✅ Status indicators  
✅ Color-coded information cards  
✅ Mobile responsive  
✅ Print-friendly  

---

## 💡 Pro Tips

1. **Photo Requirements:**
   - Size: 400x400px or larger
   - Format: JPG, PNG
   - Professional appearance
   - Clear face visibility

2. **Naming Convention:**
   - Use full proper name
   - System automatically creates URL-safe slug
   - Example: "Muhammad Ali Khan" → `/employee/muhammad-ali-khan`

3. **Status Management:**
   - Active = Employee is currently working
   - Inactive = Employee is on leave/retired
   - Status visible on profile with color indicator

4. **Bulk Addition:**
   - Use web form multiple times
   - Or use API with script for bulk import

---

**System Status:** ✅ Fully Operational  
**Last Updated:** January 2025  
**Version:** 2.0 - Professional Government Standard
