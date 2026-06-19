import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ChevronRight, Users, Shield } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const PUNJAB_LOGO = "https://customer-assets.emergentagent.com/job_hr-connect-41/artifacts/b3wqa85h_png-clipart-government-of-punjab-pakistan-project-management-unit-primary-secondary-health-department-chief-minister-others-leaf-company%20%281%29.png";

const EmployeeDirectory = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const response = await axios.get(`${API}/employees`);
      setEmployees(response.data);
    } catch (error) {
      console.error("Error fetching employees:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleViewProfile = (slug) => {
    navigate(`/employee/${slug}`);
  };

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
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            {/* Left Logo */}
            <div className="flex items-center gap-4">
              <img 
                src={PUNJAB_LOGO}
                alt="Government of Punjab"
                className="h-20 w-20 object-contain"
              />
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-emerald-800">حکومت پنجاب</h1>
                <p className="text-sm text-gray-600 font-semibold">GOVERNMENT OF THE PUNJAB</p>
              </div>
            </div>

            {/* Right Logo */}
            <div className="hidden md:block">
              <img 
                src={PUNJAB_LOGO}
                alt="Health Department"
                className="h-20 w-20 object-contain opacity-20"
              />
            </div>
          </div>

          {/* Department Title */}
          <div className="mt-4 text-center bg-emerald-700 text-white py-4 rounded-lg">
            <h2 className="text-2xl md:text-3xl font-bold">Community Health Inspector (CHI)</h2>
            <p className="text-emerald-100 text-sm mt-1">Health & Population Department — Government of the Punjab</p>
            <div className="mt-2 inline-flex items-center bg-emerald-800/50 px-4 py-1 rounded-full text-xs">
              <span>🌐 pshealthpunjab.gov.pk</span>
            </div>
          </div>
        </div>
      </header>

      {/* Official Notice Bar */}
      <div className="bg-amber-50 border-l-4 border-amber-500 py-2">
        <div className="container mx-auto px-4 flex items-center gap-2 text-sm text-amber-800">
          <Shield className="w-4 h-4" />
          <span className="font-medium">Official Employee Verification Portal - Primary & Secondary Healthcare Department Punjab</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Directory Header */}
        <div className="bg-white rounded-lg shadow-md border-t-4 border-emerald-600 p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center border-2 border-emerald-300">
                <Users className="w-7 h-7 text-emerald-700" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">EMPLOYEE DIRECTORY</h2>
                <p className="text-sm text-gray-600 mt-1">Official Verification Records - District Health Authority Lahore</p>
              </div>
            </div>
            <button
              onClick={() => navigate("/admin/dashboard")}
              className="hidden md:flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold shadow-md"
            >
              <Shield className="w-5 h-5" />
              Admin Panel
            </button>
            <button
              onClick={() => navigate("/admin/add-employee")}
              className="hidden md:flex items-center gap-2 bg-emerald-600 text-white px-5 py-3 rounded-lg hover:bg-emerald-700 transition-colors font-semibold shadow-md"
            >
              <Users className="w-5 h-5" />
              Add New Employee
            </button>
          </div>
          <div className="md:hidden flex gap-2 mt-4">
            <button
              onClick={() => navigate("/admin/dashboard")}
              className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold shadow-md"
            >
              <Shield className="w-5 h-5" />
              Admin
            </button>
            <button
              onClick={() => navigate("/admin/add-employee")}
              className="flex-1 flex items-center justify-center gap-2 bg-emerald-600 text-white px-5 py-3 rounded-lg hover:bg-emerald-700 transition-colors font-semibold shadow-md"
            >
              <Users className="w-5 h-5" />
              Add Employee
            </button>
          </div>
        </div>

        {/* Employee Cards */}
        {loading ? (
          <div className="text-center py-16">
            <div className="animate-spin w-16 h-16 border-4 border-emerald-600 border-t-transparent rounded-full mx-auto"></div>
            <p className="mt-4 text-gray-600 font-medium">Loading verified employees...</p>
          </div>
        ) : employees.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md border border-gray-200 p-16 text-center">
            <Users className="w-20 h-20 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">No employees found</p>
          </div>
        ) : (
          <div className="space-y-5">
            {employees.map((employee) => (
              <div
                key={employee.id}
                data-testid={`employee-card-${employee.slug}`}
                className="bg-white rounded-lg shadow-md border-l-4 border-emerald-600 hover:shadow-xl transition-all duration-300"
              >
                <div className="p-6">
                  <div className="flex items-center gap-5">
                    {/* Employee Photo */}
                    <div className="flex-shrink-0">
                      <div className="relative">
                        <img
                          src={employee.photo_url}
                          alt={employee.full_name}
                          className="w-24 h-24 rounded-xl object-cover border-4 border-emerald-200 shadow-md"
                        />
                        {employee.verified && (
                          <div className="absolute -bottom-2 -right-2 bg-emerald-600 rounded-full p-1.5 border-2 border-white shadow-lg">
                            <Shield className="w-4 h-4 text-white" />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Employee Info */}
                    <div className="flex-grow">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 mb-1">
                            {employee.full_name}
                          </h3>
                          <p className="text-emerald-700 font-semibold text-sm mb-1">
                            {employee.designation}
                          </p>
                          <p className="text-gray-600 text-sm mb-2 flex items-center gap-1">
                            <span className="font-medium">📍</span> {employee.uc}
                          </p>
                          <div className="flex items-center gap-3">
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-300">
                              <span className="w-2 h-2 bg-emerald-600 rounded-full mr-1.5 animate-pulse"></span>
                              {employee.status}
                            </span>
                            {employee.verified && (
                              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 border border-blue-300">
                                <Shield className="w-3 h-3 mr-1" />
                                Verified
                              </span>
                            )}
                          </div>
                        </div>
                        <ChevronRight className="w-6 h-6 text-gray-400 flex-shrink-0" />
                      </div>
                    </div>
                  </div>

                  {/* View Profile Button */}
                  <button
                    onClick={() => handleViewProfile(employee.slug)}
                    data-testid={`view-profile-btn-${employee.slug}`}
                    className="mt-5 w-full flex items-center justify-between px-5 py-3 border-2 border-emerald-600 text-emerald-700 rounded-lg hover:bg-emerald-50 transition-all duration-200 font-semibold shadow-sm hover:shadow-md"
                  >
                    <span className="text-sm flex items-center gap-2">
                      <Shield className="w-4 h-4" />
                      View Official Verification Profile
                    </span>
                    <span className="text-xs bg-emerald-100 px-3 py-1 rounded-full font-mono border border-emerald-300">#{employee.slug}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer Note */}
        <div className="mt-8 bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
          <p className="text-sm text-blue-800">
            <strong>Note:</strong> Click on any employee card to view their complete official verification profile and credentials.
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

export default EmployeeDirectory;