import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Save, AlertCircle, CheckCircle } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;
const PUNJAB_LOGO = "https://customer-assets.emergentagent.com/job_hr-connect-41/artifacts/b3wqa85h_png-clipart-government-of-punjab-pakistan-project-management-unit-primary-secondary-health-department-chief-minister-others-leaf-company%20%281%29.png";

const EditEmployee = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [uploadingImage, setUploadingImage] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  
  const [formData, setFormData] = useState({
    full_name: "",
    designation: "",
    photo_url: "",
    cnic: "",
    phone: "",
    uc: "",
    district: "",
    area: "",
    uc_office: "",
    validity: "",
    status: "Active",
    verified: true,
    employee_id: ""
  });

  useEffect(() => {
    fetchEmployee();
  }, [slug]);

  const fetchEmployee = async () => {
    try {
      const response = await axios.get(`${API}/employees/${slug}`);
      setFormData(response.data);
      setImagePreview(response.data.photo_url);
    } catch (error) {
      setMessage({ type: "error", text: "Failed to load employee data" });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Check file size
    if (file.size > 5 * 1024 * 1024) {
      alert("File size too large! Maximum 5MB allowed.");
      return;
    }

    // Check file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      alert("Only JPG, PNG, and WEBP images are allowed!");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);

    setUploadingImage(true);
    const formDataUpload = new FormData();
    formDataUpload.append('file', file);

    try {
      const response = await axios.post(`${API}/upload-image`, formDataUpload, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      // Use data_url (base64) - guaranteed to work everywhere
      const imageUrl = response.data.data_url || `${BACKEND_URL}${response.data.url}`;
      setFormData(prev => ({ ...prev, photo_url: imageUrl }));
      
      console.log("✅ Image uploaded and will display everywhere");
    } catch (error) {
      console.error("Upload error:", error);
      alert("Image upload failed: " + (error.response?.data?.detail || error.message));
      setImagePreview(null);
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: "", text: "" });

    try {
      await axios.put(`${API}/employees/${slug}`, formData);
      setMessage({ type: "success", text: "✅ Employee updated successfully!" });
      setTimeout(() => navigate('/admin/dashboard'), 1500);
    } catch (error) {
      setMessage({ type: "error", text: `❌ Error: ${error.response?.data?.detail || "Failed to update"}` });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-emerald-600 border-t-transparent rounded-full mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading employee data...</p>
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
          <button
            onClick={() => navigate("/admin/dashboard")}
            className="flex items-center text-emerald-700 hover:text-emerald-900 mb-4 transition-colors font-medium"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            <span className="text-sm">← Back to Dashboard</span>
          </button>

          <div className="flex items-center gap-4">
            <img src={PUNJAB_LOGO} alt="Punjab Logo" className="h-16 w-16 object-contain" />
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-emerald-800">Edit Employee</h1>
              <p className="text-xs text-gray-600 font-semibold">Employee Management System</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="bg-white rounded-xl shadow-2xl border-t-4 border-emerald-600 p-8">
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
              />
            </div>

            {/* Photo Upload */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Employee Photo</label>
              <div className="space-y-3">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-600 focus:outline-none"
                />
                {uploadingImage && (
                  <div className="flex items-center gap-2 text-blue-600">
                    <div className="animate-spin w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full"></div>
                    <span className="text-sm">Uploading image...</span>
                  </div>
                )}
                {imagePreview && (
                  <img src={imagePreview} alt="Preview" className="w-24 h-24 rounded-lg object-cover border-2 border-emerald-300" />
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Designation */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Designation</label>
                <select
                  name="designation"
                  value={formData.designation}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-600 focus:outline-none"
                >
                  <option>Community Health Inspector (CHI)</option>
                  <option>Community Health Inspector (LHV)</option>
                  <option>Community Health Inspector (MHW)</option>
                </select>
              </div>

              {/* CNIC */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">CNIC</label>
                <input
                  type="text"
                  name="cnic"
                  value={formData.cnic}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-600 focus:outline-none"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-600 focus:outline-none"
                />
              </div>

              {/* Union Council */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Union Council</label>
                <input
                  type="text"
                  name="uc"
                  value={formData.uc}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-600 focus:outline-none"
                />
              </div>

              {/* District */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">District</label>
                <input
                  type="text"
                  name="district"
                  value={formData.district}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-600 focus:outline-none"
                />
              </div>

              {/* UC Office */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">UC Office</label>
                <input
                  type="text"
                  name="uc_office"
                  value={formData.uc_office}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-600 focus:outline-none"
                />
              </div>

              {/* Status */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-600 focus:outline-none"
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>

              {/* Validity */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Validity</label>
                <input
                  type="text"
                  name="validity"
                  value={formData.validity}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-600 focus:outline-none"
                />
              </div>
            </div>

            {/* Area */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Area</label>
              <input
                type="text"
                name="area"
                value={formData.area}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-600 focus:outline-none"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-6 flex gap-4">
              <button
                type="submit"
                disabled={saving}
                className="flex-grow bg-gradient-to-r from-emerald-600 to-emerald-700 text-white py-4 rounded-lg font-bold text-lg hover:from-emerald-700 hover:to-emerald-800 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {saving ? (
                  <>
                    <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"></div>
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <Save className="w-5 h-5" />
                    <span>Save Changes</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => navigate('/admin/dashboard')}
                className="px-8 py-4 bg-gray-600 text-white rounded-lg font-bold text-lg hover:bg-gray-700 transition-all shadow-lg"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditEmployee;
