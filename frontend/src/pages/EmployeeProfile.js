import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, CheckCircle, User, Phone, MapPin, Calendar, Building, FileText, Shield, Award } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const PUNJAB_LOGO = "https://customer-assets.emergentagent.com/job_hr-connect-41/artifacts/b3wqa85h_png-clipart-government-of-punjab-pakistan-project-management-unit-primary-secondary-health-department-chief-minister-others-leaf-company%20%281%29.png";

const EmployeeProfile = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchEmployee();
  }, [slug]);

  const fetchEmployee = async () => {
    try {
      const response = await axios.get(`${API}/employees/${slug}`);
      setEmployee(response.data);
    } catch (error) {
      console.error("Error fetching employee:", error);
      setError("Employee not found");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-16 h-16 border-4 border-emerald-600 border-t-transparent rounded-full mx-auto"></div>
          <p className="mt-4 text-gray-600 font-medium">Loading verification profile...</p>
        </div>
      </div>
    );
  }

  if (error || !employee) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center bg-white p-12 rounded-lg shadow-xl">
          <div className="text-6xl mb-4">❌</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Employee Not Found</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => navigate("/")}
            className="bg-emerald-600 text-white px-8 py-3 rounded-lg hover:bg-emerald-700 font-semibold shadow-md"
          >
            Back to Directory
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Top Bar */}
      <div className="bg-emerald-900 text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-xs">
          <span>حکومت پنجاب | Government of the Punjab</span>
          <span>🇵🇰 Islamic Republic of Pakistan</span>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white border-b-4 border-emerald-700 shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Left Logo */}
            <div className="flex items-center gap-4">
              <img 
                src={PUNJAB_LOGO}
                alt="Government of Punjab"
                className="h-16 w-16 object-contain"
              />
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-emerald-800">حکومت پنجاب</h1>
                <p className="text-xs text-gray-600 font-semibold">GOVERNMENT OF THE PUNJAB</p>
              </div>
            </div>

            {/* Right Logo */}
            <div className="hidden md:block">
              <img 
                src={PUNJAB_LOGO}
                alt="Health Department"
                className="h-16 w-16 object-contain opacity-20"
              />
            </div>
          </div>

          {/* Department Title */}
          <div className="mt-3 text-center bg-emerald-700 text-white py-3 rounded-lg">
            <h2 className="text-xl md:text-2xl font-bold">Community Health Inspector (CHI)</h2>
            <p className="text-emerald-100 text-xs mt-1">Health & Population Department — Government of the Punjab</p>
            <div className="mt-2 inline-flex items-center bg-emerald-800/50 px-3 py-1 rounded-full text-xs">
              <span>🌐 pshealthpunjab.gov.pk</span>
            </div>
          </div>
        </div>
      </header>

      {/* Verification Notice Bar */}
      <div className="bg-blue-600 text-white py-2">
        <div className="container mx-auto px-4 flex items-center justify-center gap-2 text-sm font-medium">
          <Shield className="w-4 h-4" />
          <span>OFFICIAL EMPLOYEE VERIFICATION RECORD</span>
        </div>
      </div>

      {/* Program Banner - CM Punjab Community Health Initiative */}
      <div className="container mx-auto px-4 py-6 max-w-5xl">
        <div className="bg-gradient-to-r from-emerald-600 to-emerald-800 rounded-2xl overflow-hidden shadow-2xl">
          <div className="relative">
            <img 
              src="https://customer-assets.emergentagent.com/job_hr-connect-41/artifacts/4iwualn8_punjab-s-healthcare-system-takes-significant-step-forward-launch-maryam-nawaz-community-health-inspe-1767695445-8836.jpg" 
              alt="Community Health Inspector Program - Punjab Healthcare Initiative" 
              className="w-full h-64 object-cover"
              crossOrigin="anonymous"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/80 via-transparent to-transparent flex items-end">
              <div className="p-6 text-white">
                <h3 className="text-2xl md:text-3xl font-bold mb-2">وزیراعلیٰ پنجاب • Community Health Inspector Program</h3>
                <p className="text-emerald-100 text-sm md:text-base">رہبر بہتر صحت کی، بہتر زندگی کا آغاز • Building stronger, healthier communities</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Verification Header */}
        <div className="bg-emerald-700 text-white rounded-t-xl px-6 py-4 flex items-center gap-3 border-b-4 border-emerald-800">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
            <Shield className="w-6 h-6 text-emerald-700" />
          </div>
          <div>
            <span className="font-bold uppercase tracking-wider text-sm">Official Employee Verification</span>
            <p className="text-emerald-100 text-xs mt-0.5">District Health Authority Lahore - Primary & Secondary Healthcare Department</p>
          </div>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-b-xl shadow-2xl border-l-4 border-r-4 border-b-4 border-emerald-600 p-8">
          {/* Employee Header */}
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-8 pb-8 border-b-2 border-gray-200">
            {/* Photo */}
            <div className="relative">
              <div className="relative">
                <img
                  src={employee.photo_url}
                  alt={employee.full_name}
                  data-testid="employee-photo"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://ui-avatars.com/api/?name=' + encodeURIComponent(employee.full_name) + '&size=200&background=10b981&color=fff&bold=true';
                  }}
                  className="w-48 h-48 rounded-xl object-cover border-4 border-emerald-300 shadow-lg"
                />
                {employee.verified && (
                  <div className="absolute -bottom-3 -right-3 bg-emerald-600 rounded-full p-3 border-4 border-white shadow-xl">
                    <CheckCircle className="w-8 h-8 text-white" />
                  </div>
                )}
              </div>
              {/* Official Seal */}
              <div className="mt-4 text-center">
                <img 
                  src={PUNJAB_LOGO}
                  alt="Official Seal"
                  className="h-16 w-16 mx-auto opacity-30"
                />
              </div>
            </div>

            {/* Basic Info */}
            <div className="flex-grow text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2" data-testid="employee-name">
                {employee.full_name}
              </h2>
              <p className="text-emerald-700 font-bold text-xl mb-4" data-testid="employee-designation">
                {employee.designation}
              </p>

              {employee.verified && (
                <div className="inline-flex items-center px-5 py-2 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-full font-bold shadow-lg mb-4">
                  <CheckCircle className="w-5 h-5 mr-2" />
                  VERIFIED EMPLOYEE
                </div>
              )}

              {/* Quick Info Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
                <div className="bg-emerald-50 border-l-4 border-emerald-600 p-3 rounded">
                  <div className="flex items-center gap-2 text-gray-700">
                    <MapPin className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <div>
                      <span className="text-xs text-gray-500 block">Union Council</span>
                      <span className="font-semibold text-sm">{employee.uc}</span>
                    </div>
                  </div>
                </div>
                <div className="bg-blue-50 border-l-4 border-blue-600 p-3 rounded">
                  <div className="flex items-center gap-2 text-gray-700">
                    <Building className="w-4 h-4 text-blue-600 flex-shrink-0" />
                    <div>
                      <span className="text-xs text-gray-500 block">District</span>
                      <span className="font-semibold text-sm">{employee.district}</span>
                    </div>
                  </div>
                </div>
                <div className="bg-amber-50 border-l-4 border-amber-600 p-3 rounded md:col-span-2">
                  <div className="flex items-center gap-2 text-gray-700">
                    <Calendar className="w-4 h-4 text-amber-600 flex-shrink-0" />
                    <div>
                      <span className="text-xs text-gray-500 block">Valid Until</span>
                      <span className="font-semibold text-sm">{employee.validity}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Status Banner */}
          <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-xl py-4 px-6 text-center mb-8 shadow-lg">
            <div className="flex items-center justify-center gap-2">
              <Award className="w-6 h-6" />
              <span className="font-bold text-lg">Status: Verified & {employee.status}</span>
              <span className="w-3 h-3 bg-white rounded-full animate-pulse"></span>
            </div>
          </div>

          {/* Employee Details Section */}
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 border-2 border-gray-200">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b-2 border-emerald-600">
              <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">EMPLOYEE DETAILS</h3>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Full Name */}
              <div className="bg-white rounded-xl p-5 border-l-4 border-emerald-500 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <User className="w-6 h-6 text-emerald-700" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1 font-semibold">Full Name</p>
                    <p className="font-bold text-gray-900 text-lg">{employee.full_name}</p>
                  </div>
                </div>
              </div>

              {/* Designation */}
              <div className="bg-white rounded-xl p-5 border-l-4 border-blue-500 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Award className="w-6 h-6 text-blue-700" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1 font-semibold">Designation</p>
                    <p className="font-bold text-gray-900 text-lg">{employee.designation}</p>
                  </div>
                </div>
              </div>

              {/* CNIC */}
              <div className="bg-white rounded-xl p-5 border-l-4 border-purple-500 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FileText className="w-6 h-6 text-purple-700" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1 font-semibold">CNIC</p>
                    <p className="font-bold text-gray-900 text-lg font-mono">{employee.cnic}</p>
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className="bg-white rounded-xl p-5 border-l-4 border-green-500 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-green-700" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1 font-semibold">Phone</p>
                    <p className="font-bold text-gray-900 text-lg font-mono">{employee.phone}</p>
                  </div>
                </div>
              </div>

              {/* Area */}
              <div className="bg-white rounded-xl p-5 border-l-4 border-orange-500 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-orange-700" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1 font-semibold">Area</p>
                    <p className="font-bold text-gray-900">{employee.area}</p>
                  </div>
                </div>
              </div>

              {/* Union Council */}
              <div className="bg-white rounded-xl p-5 border-l-4 border-indigo-500 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Building className="w-6 h-6 text-indigo-700" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1 font-semibold">Union Council</p>
                    <p className="font-bold text-gray-900">{employee.uc}</p>
                  </div>
                </div>
              </div>

              {/* UC Office */}
              <div className="bg-white rounded-xl p-5 border-l-4 border-teal-500 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Building className="w-6 h-6 text-teal-700" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1 font-semibold">UC Office</p>
                    <p className="font-bold text-gray-900">{employee.uc_office}</p>
                  </div>
                </div>
              </div>

              {/* District */}
              <div className="bg-white rounded-xl p-5 border-l-4 border-pink-500 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-pink-700" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1 font-semibold">District</p>
                    <p className="font-bold text-gray-900">{employee.district}</p>
                  </div>
                </div>
              </div>

              {/* Validity */}
              <div className="bg-white rounded-xl p-5 border-l-4 border-amber-500 shadow-sm hover:shadow-md transition-shadow md:col-span-2">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-6 h-6 text-amber-700" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1 font-semibold">Validity Period</p>
                    <p className="font-bold text-gray-900 text-lg">{employee.validity}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* About CHI Program */}
        <div className="mt-8 bg-white rounded-xl shadow-lg border-t-4 border-emerald-600 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
              <span className="text-2xl">💚</span>
            </div>
            <h3 className="text-xl font-bold text-gray-800">ABOUT CHI PROGRAM</h3>
          </div>
          <p className="text-gray-700 leading-relaxed">
            The Community Health Inspector (CHI) program is an official initiative by the Health & Population Department, 
            Government of the Punjab, Pakistan. This program is dedicated to improving community health services across the province. 
            CHIs are professionally trained healthcare workers committed to ensuring public health, wellness, and preventive healthcare 
            in their respective assigned areas under the District Health Authority.
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-emerald-900 text-white py-10 mt-16 border-t-4 border-emerald-700">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Logo & Info */}
            <div className="text-center md:text-left">
              <img 
                src={PUNJAB_LOGO}
                alt="Government of Punjab"
                className="h-16 w-16 mx-auto md:mx-0 mb-4 bg-white rounded-full p-2"
              />
              <h3 className="text-lg font-bold mb-2">Community Health Inspector (CHI)</h3>
              <p className="text-emerald-200 text-sm">Health & Population Department</p>
              <p className="text-emerald-200 text-sm">Government of the Punjab</p>
            </div>

            {/* Links */}
            <div className="text-center">
              <h4 className="font-bold mb-3 text-emerald-100">Official Information</h4>
              <ul className="space-y-2 text-sm text-emerald-200">
                <li>Primary & Secondary Healthcare</li>
                <li>District Health Authority Lahore</li>
                <li>Employee Verification Portal</li>
              </ul>
            </div>

            {/* Contact */}
            <div className="text-center md:text-right">
              <h4 className="font-bold mb-3 text-emerald-100">Contact Information</h4>
              <p className="text-sm text-emerald-200 mb-1">🌐 pshealthpunjab.gov.pk</p>
              <p className="text-sm text-emerald-200 mb-1">📧 info@pshealthpunjab.gov.pk</p>
              <p className="text-sm text-emerald-200">📞 0303-9277291</p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-emerald-800 text-center">
            <p className="text-emerald-200 text-sm">Powered by Community Health Inspector Program</p>
            <p className="text-emerald-300 text-xs mt-2">© 2025 Health & Population Department, Government of the Punjab, Pakistan</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default EmployeeProfile;