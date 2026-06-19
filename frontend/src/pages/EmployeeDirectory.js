import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ChevronRight, Users } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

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
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-emerald-700 to-emerald-600 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center mb-3">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
              <span className="text-2xl">🏛️</span>
            </div>
            <span className="ml-3 text-sm uppercase tracking-wider">Government of the Punjab</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Community Health Inspector (CHI)</h1>
          <p className="text-emerald-100">Health & Population Department — Government of the Punjab</p>
          <div className="mt-4 inline-flex items-center bg-emerald-800/50 px-4 py-2 rounded-full">
            <span className="text-sm">🌐 pshealthpunjab.gov.pk</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Directory Header */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-emerald-700" />
            </div>
            <h2 className="text-xl font-semibold text-gray-800">EMPLOYEE DIRECTORY</h2>
          </div>
        </div>

        {/* Employee Cards */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin w-12 h-12 border-4 border-emerald-600 border-t-transparent rounded-full mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading employees...</p>
          </div>
        ) : employees.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
            <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600">No employees found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {employees.map((employee) => (
              <div
                key={employee.id}
                data-testid={`employee-card-${employee.slug}`}
                className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200"
              >
                <div className="p-6">
                  <div className="flex items-center gap-4">
                    {/* Employee Photo */}
                    <div className="flex-shrink-0">
                      <img
                        src={employee.photo_url}
                        alt={employee.full_name}
                        className="w-20 h-20 rounded-lg object-cover border-2 border-emerald-200"
                      />
                    </div>

                    {/* Employee Info */}
                    <div className="flex-grow">
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {employee.full_name}
                      </h3>
                      <p className="text-emerald-700 font-medium text-sm mb-1">
                        {employee.designation}
                      </p>
                      <p className="text-gray-600 text-sm mb-2">{employee.uc}</p>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                        <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full mr-1.5"></span>
                        {employee.status}
                      </span>
                    </div>

                    {/* Arrow */}
                    <div className="flex-shrink-0">
                      <ChevronRight className="w-6 h-6 text-gray-400" />
                    </div>
                  </div>

                  {/* View Profile Button */}
                  <button
                    onClick={() => handleViewProfile(employee.slug)}
                    data-testid={`view-profile-btn-${employee.slug}`}
                    className="mt-4 w-full flex items-center justify-between px-4 py-2 border border-emerald-600 text-emerald-700 rounded-lg hover:bg-emerald-50 transition-colors duration-200"
                  >
                    <span className="text-sm font-medium flex items-center">
                      <span className="mr-2">🔍</span>
                      View Official Verification Profile
                    </span>
                    <span className="text-xs bg-emerald-100 px-2 py-1 rounded">#{employee.slug}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer Note */}
        <p className="text-center text-gray-500 text-sm mt-8">
          Click an employee card to view their official verification profile
        </p>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-emerald-700 to-emerald-600 text-white py-12 mt-16">
        <div className="container mx-auto px-4 text-center">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🏛️</span>
          </div>
          <h3 className="text-xl font-semibold mb-2">Community Health Inspector (CHI)</h3>
          <p className="text-emerald-100 mb-1">Health & Population Department</p>
          <p className="text-emerald-100 mb-4">Government of the Punjab</p>
          <p className="text-emerald-200 text-sm">Powered by Community Health Inspector Program</p>
          <p className="text-emerald-300 text-xs mt-2">© 2025 Health & Population Department, Punjab</p>
        </div>
      </footer>
    </div>
  );
};

export default EmployeeDirectory;