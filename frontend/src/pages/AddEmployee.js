import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { UserPlus, ArrowLeft, CheckCircle, AlertCircle } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const PUNJAB_LOGO = "https://customer-assets.emergentagent.com/job_hr-connect-41/artifacts/b3wqa85h_png-clipart-government-of-punjab-pakistan-project-management-unit-primary-secondary-health-department-chief-minister-others-leaf-company%20%281%29.png";

const AddEmployee = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  
  const [formData, setFormData] = useState({
    full_name: "",
    designation: "Community Health Inspector (CHI)",
    photo_url: "",
    cnic: "",
    phone: "",
    uc: "UC 149, Raiwind",
    district: "Lahore",
    area: "",
    uc_office: "MNHC, Raiwind",
    validity: "31 December 2027",
    status: "Active",
    verified: true
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const createSlug = (name) => {
    return name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: "", text: "" });

    try {
      const slug = createSlug(formData.full_name);
      const employeeData = {
        ...formData,
        slug
      };

      await axios.post(`${API}/employees`, employeeData);
      
      setMessage({ 
        type: "success", 
        text: `✅ Employee added successfully! Profile URL: /employee/${slug}` 
      });
      
      setTimeout(() => {
        navigate(`/employee/${slug}`);
      }, 2000);
    } catch (error) {
      setMessage({ 
        type: "error", 
        text: `❌ Error: ${error.response?.data?.detail || "Failed to add employee"}` 
      });
    } finally {
      setLoading(false);
    }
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
        <div className="container mx-auto px-4 py-4">
          <button
            onClick={() => navigate("/")}
            className="flex items-center text-emerald-700 hover:text-emerald-900 mb-4 transition-colors font-medium"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            <span className="text-sm">← Back to Directory</span>
          </button>

          <div className="flex items-center justify-between">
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
          </div>

          <div className="mt-3 text-center bg-emerald-700 text-white py-3 rounded-lg">
            <h2 className="text-xl md:text-2xl font-bold">Add New CHI Employee</h2>
            <p className="text-emerald-100 text-xs mt-1">Employee Management System - District Health Authority</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="bg-white rounded-xl shadow-2xl border-t-4 border-emerald-600 p-8">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b-2 border-emerald-600">
            <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center">
              <UserPlus className="w-7 h-7 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-800">NEW EMPLOYEE REGISTRATION</h3>
              <p className="text-sm text-gray-600">Fill in the employee details below</p>
            </div>
          </div>

          {message.text && (
            <div className={`mb-6 p-4 rounded-lg border-l-4 ${
              message.type === "success" 
                ? "bg-green-50 border-green-600 text-green-800" 
                : "bg-red-50 border-red-600 text-red-800"
            } flex items-center gap-2`}>
              {message.type === "success" ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
              <span>{message.text}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
              <input
                type="text"
                name="full_name"
                required
                value={formData.full_name}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-600 focus:outline-none"
                placeholder="e.g., Fatima Khan"
              />
            </div>

            {/* Designation */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Designation *</label>
              <select
                name="designation"
                required
                value={formData.designation}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-600 focus:outline-none"
              >
                <option value="Community Health Inspector (CHI)">Community Health Inspector (CHI)</option>
                <option value="Community Health Inspector (LHV)">Community Health Inspector (LHV)</option>
                <option value="Community Health Inspector (MHW)">Community Health Inspector (MHW)</option>
              </select>
            </div>

            {/* Photo URL */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Photo URL *</label>
              <input
                type="url"
                name="photo_url"
                required
                value={formData.photo_url}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-600 focus:outline-none"
                placeholder="https://example.com/photo.jpg"
              />
              <p className="text-xs text-gray-500 mt-1">Upload photo online and paste URL here</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* CNIC */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">CNIC *</label>
                <input
                  type="text"
                  name="cnic"
                  required
                  value={formData.cnic}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-600 focus:outline-none"
                  placeholder="12345-1234567-1"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Phone *</label>
                <input
                  type="text"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-600 focus:outline-none"
                  placeholder="03001234567"
                />
              </div>
            </div>

            {/* Area */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Area *</label>
              <input
                type="text"
                name="area"
                required
                value={formData.area}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-600 focus:outline-none"
                placeholder="e.g., Model Town, Raiwind"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Union Council */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Union Council *</label>
                <input
                  type="text"
                  name="uc"
                  required
                  value={formData.uc}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-600 focus:outline-none"
                  placeholder="UC 149, Raiwind"
                />
              </div>

              {/* District */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">District *</label>
                <input
                  type="text"
                  name="district"
                  required
                  value={formData.district}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-600 focus:outline-none"
                  placeholder="Lahore"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* UC Office */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">UC Office *</label>
                <input
                  type="text"
                  name="uc_office"
                  required
                  value={formData.uc_office}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-600 focus:outline-none"
                  placeholder="MNHC, Raiwind"
                />
              </div>

              {/* Validity */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Validity *</label>
                <input
                  type="text"
                  name="validity"
                  required
                  value={formData.validity}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-600 focus:outline-none"
                  placeholder="31 December 2027"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Status */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Status *</label>
                <select
                  name="status"
                  required
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-600 focus:outline-none"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              {/* Verified */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Verification Status</label>
                <label className="flex items-center gap-3 px-4 py-3 border-2 border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="checkbox"
                    name="verified"
                    checked={formData.verified}
                    onChange={handleChange}
                    className="w-5 h-5 text-emerald-600"
                  />
                  <span className="text-sm font-medium">Verified Employee</span>
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-6">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-emerald-600 to-emerald-700 text-white py-4 rounded-lg font-bold text-lg hover:from-emerald-700 hover:to-emerald-800 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"></div>
                    <span>Adding Employee...</span>
                  </>
                ) : (
                  <>
                    <UserPlus className="w-5 h-5" />
                    <span>Add Employee</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddEmployee;