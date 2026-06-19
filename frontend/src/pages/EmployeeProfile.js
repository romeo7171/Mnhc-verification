import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, CheckCircle, User, Phone, MapPin, Calendar, Building, FileText } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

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
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-emerald-600 border-t-transparent rounded-full mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (error || !employee) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">❌</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Employee Not Found</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => navigate("/")}
            className="bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700"
          >
            Back to Directory
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-emerald-700 to-emerald-600 text-white py-8">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <button
            onClick={() => navigate("/")}
            data-testid="back-to-directory-btn"
            className="flex items-center text-white hover:text-emerald-100 mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            <span className="text-sm">All Employees</span>
          </button>

          <div className="text-center">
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
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Verification Header */}
        <div className="bg-emerald-700 text-white rounded-t-lg px-6 py-4 flex items-center gap-2">
          <CheckCircle className="w-5 h-5" />
          <span className="font-semibold uppercase tracking-wide text-sm">Official Employee Verification</span>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-b-lg shadow-lg border border-gray-200 p-8">
          {/* Employee Header */}
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-8">
            {/* Photo */}
            <div className="relative">
              <img
                src={employee.photo_url}
                alt={employee.full_name}
                data-testid="employee-photo"
                className="w-40 h-40 rounded-lg object-cover border-4 border-emerald-200"
              />
              {employee.verified && (
                <div className="absolute -bottom-2 -right-2 bg-emerald-600 rounded-full p-2">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
              )}
            </div>

            {/* Basic Info */}
            <div className="flex-grow text-center md:text-left">
              <h2 className="text-3xl font-bold text-gray-900 mb-2" data-testid="employee-name">
                {employee.full_name}
              </h2>
              <p className="text-emerald-700 font-semibold text-lg mb-4" data-testid="employee-designation">
                {employee.designation}
              </p>

              {employee.verified && (
                <div className="inline-flex items-center px-4 py-2 bg-emerald-100 border-2 border-emerald-600 text-emerald-800 rounded-full font-medium mb-4">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  VERIFIED EMPLOYEE
                </div>
              )}

              {/* Quick Info */}
              <div className="space-y-2 mt-4">
                <div className="flex items-center justify-center md:justify-start gap-2 text-gray-700">
                  <MapPin className="w-4 h-4 text-emerald-600" />
                  <span className="font-medium">UC:</span>
                  <span>{employee.uc}</span>
                </div>
                <div className="flex items-center justify-center md:justify-start gap-2 text-gray-700">
                  <Building className="w-4 h-4 text-emerald-600" />
                  <span className="font-medium">District:</span>
                  <span>{employee.district}</span>
                </div>
                <div className="flex items-center justify-center md:justify-start gap-2 text-gray-700">
                  <Calendar className="w-4 h-4 text-emerald-600" />
                  <span className="font-medium">Valid Until:</span>
                  <span>{employee.validity}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Status Banner */}
          <div className="bg-emerald-600 text-white rounded-lg py-4 px-6 text-center mb-8">
            <div className="flex items-center justify-center gap-2">
              <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
              <span className="font-semibold text-lg">Status: Verified & {employee.status}</span>
            </div>
          </div>

          {/* Employee Details Section */}
          <div className="bg-gray-50 rounded-lg p-6">
            <div className="flex items-center gap-2 mb-6">
              <FileText className="w-5 h-5 text-emerald-700" />
              <h3 className="text-xl font-semibold text-gray-800">EMPLOYEE DETAILS</h3>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <User className="w-5 h-5 text-emerald-700" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Full Name</p>
                    <p className="font-semibold text-gray-900">{employee.full_name}</p>
                  </div>
                </div>
              </div>

              {/* Designation */}
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FileText className="w-5 h-5 text-emerald-700" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Designation</p>
                    <p className="font-semibold text-gray-900">{employee.designation}</p>
                  </div>
                </div>
              </div>

              {/* CNIC */}
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FileText className="w-5 h-5 text-emerald-700" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">CNIC</p>
                    <p className="font-semibold text-gray-900">{employee.cnic}</p>
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-emerald-700" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Phone</p>
                    <p className="font-semibold text-gray-900">{employee.phone}</p>
                  </div>
                </div>
              </div>

              {/* Area */}
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-emerald-700" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Area</p>
                    <p className="font-semibold text-gray-900">{employee.area}</p>
                  </div>
                </div>
              </div>

              {/* Union Council */}
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Building className="w-5 h-5 text-emerald-700" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Union Council</p>
                    <p className="font-semibold text-gray-900">{employee.uc}</p>
                  </div>
                </div>
              </div>

              {/* UC Office */}
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Building className="w-5 h-5 text-emerald-700" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">UC Office</p>
                    <p className="font-semibold text-gray-900">{employee.uc_office}</p>
                  </div>
                </div>
              </div>

              {/* District */}
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-emerald-700" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">District</p>
                    <p className="font-semibold text-gray-900">{employee.district}</p>
                  </div>
                </div>
              </div>

              {/* Validity */}
              <div className="bg-white rounded-lg p-4 border border-gray-200 md:col-span-2">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-5 h-5 text-emerald-700" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Validity</p>
                    <p className="font-semibold text-gray-900">{employee.validity}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* About CHI Program */}
        <div className="mt-8 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
              <span>💚</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-800">ABOUT CHI PROGRAM</h3>
          </div>
          <p className="text-gray-600 leading-relaxed">
            The Community Health Inspector (CHI) program is an initiative by the Health & Population Department, 
            Government of the Punjab, aimed at improving community health services across the province. CHIs are 
            trained healthcare professionals dedicated to ensuring public health and wellness in their respective areas.
          </p>
        </div>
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

export default EmployeeProfile;
