#!/usr/bin/env python3
"""
Backend API Test for ID Card Generator
Tests the employee API endpoint used by the ID Card Generator
"""

import requests
import sys
import os

# Get backend URL from environment
BACKEND_URL = os.environ.get('REACT_APP_BACKEND_URL', 'https://hr-connect-41.preview.emergentagent.com')
API_URL = f"{BACKEND_URL}/api"

def test_get_employees():
    """Test GET /api/employees endpoint"""
    print("=" * 80)
    print("Testing GET /api/employees endpoint")
    print("=" * 80)
    
    try:
        response = requests.get(f"{API_URL}/employees", timeout=10)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            employees = response.json()
            print(f"✓ Successfully retrieved {len(employees)} employees")
            
            # Search for the test employee with CNIC 99999-9999999-9
            test_employee = None
            for emp in employees:
                if emp.get('cnic') == '99999-9999999-9':
                    test_employee = emp
                    break
            
            if test_employee:
                print(f"\n✓ Found test employee with CNIC 99999-9999999-9")
                print(f"  Name: {test_employee.get('full_name')}")
                print(f"  Designation: {test_employee.get('designation')}")
                print(f"  Employee ID: {test_employee.get('employee_id')}")
                print(f"  Phone: {test_employee.get('phone')}")
                print(f"  UC Office: {test_employee.get('uc_office')}")
                print(f"  Area: {test_employee.get('area')}")
                print(f"  UC: {test_employee.get('uc')}")
                print(f"  District: {test_employee.get('district')}")
                print(f"  Photo URL: {test_employee.get('photo_url')}")
                print(f"  Slug: {test_employee.get('slug')}")
                
                # Verify all required fields are present
                required_fields = ['full_name', 'designation', 'cnic', 'phone', 'uc', 
                                 'district', 'area', 'uc_office', 'photo_url', 'slug']
                missing_fields = [field for field in required_fields if not test_employee.get(field)]
                
                if missing_fields:
                    print(f"\n✗ Missing required fields: {', '.join(missing_fields)}")
                    return False
                else:
                    print(f"\n✓ All required fields present for ID card generation")
                    return True
            else:
                print(f"\n✗ Test employee with CNIC 99999-9999999-9 not found")
                print(f"  Available CNICs: {[emp.get('cnic') for emp in employees[:5]]}")
                return False
        else:
            print(f"✗ Failed to retrieve employees: {response.status_code}")
            print(f"  Response: {response.text}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"✗ Request failed: {e}")
        return False
    except Exception as e:
        print(f"✗ Unexpected error: {e}")
        return False

def main():
    print("\n" + "=" * 80)
    print("BACKEND API TEST FOR ID CARD GENERATOR")
    print("=" * 80)
    print(f"Backend URL: {BACKEND_URL}")
    print(f"API URL: {API_URL}")
    print("=" * 80 + "\n")
    
    # Test employee API
    test_passed = test_get_employees()
    
    print("\n" + "=" * 80)
    if test_passed:
        print("✓ BACKEND API TEST PASSED")
        print("  The employee API is working correctly and returns the test employee data")
        print("  required for ID card generation.")
    else:
        print("✗ BACKEND API TEST FAILED")
        print("  The employee API is not returning the expected test employee data.")
    print("=" * 80 + "\n")
    
    sys.exit(0 if test_passed else 1)

if __name__ == "__main__":
    main()
