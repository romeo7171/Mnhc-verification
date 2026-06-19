import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Shield, Lock, User, AlertCircle } from "lucide-react";

const PUNJAB_LOGO = "https://customer-assets.emergentagent.com/job_hr-connect-41/artifacts/b3wqa85h_png-clipart-government-of-punjab-pakistan-project-management-unit-primary-secondary-health-department-chief-minister-others-leaf-company%20%281%29.png";

const AdminLogin = () => {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Simple authentication - Username: Admin, Password: Romeo
    if (credentials.username === "Admin" && credentials.password === "Romeo") {
      // Set session
      sessionStorage.setItem("adminAuthenticated", "true");
      sessionStorage.setItem("adminUser", "Admin");
      
      // Redirect to dashboard
      setTimeout(() => {
        navigate("/admin/dashboard");
      }, 500);
    } else {
      setError("❌ Invalid username or password!");
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setCredentials(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
    setError("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-700 flex items-center justify-center px-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      <div className="relative w-full max-w-md">
        {/* Top Bar */}
        <div className="bg-white/10 backdrop-blur-sm text-white py-2 px-4 rounded-t-lg">
          <div className="flex justify-between items-center text-xs">
            <span>حکومت پنجاب | Government of the Punjab</span>
            <span>🇵🇰 Pakistan</span>
          </div>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-b-lg shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-emerald-700 to-emerald-600 text-white py-8 px-6 text-center">
            <div className="flex justify-center mb-4">
              <img 
                src={PUNJAB_LOGO}
                alt="Punjab Government"
                className="h-20 w-20 bg-white rounded-full p-2"
              />
            </div>
            <h1 className="text-2xl font-bold mb-2">ADMIN PANEL</h1>
            <p className="text-emerald-100 text-sm">Employee Management System</p>
            <div className="mt-4 inline-flex items-center gap-2 bg-emerald-800/50 px-4 py-2 rounded-full">
              <Shield className="w-4 h-4" />
              <span className="text-xs">Secure Access Only</span>
            </div>
          </div>

          {/* Login Form */}
          <div className="p-8">
            <div className="flex items-center justify-center gap-2 mb-6">
              <Lock className="w-6 h-6 text-emerald-700" />
              <h2 className="text-xl font-bold text-gray-800">Administrator Login</h2>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-600 text-red-800 rounded flex items-center gap-2">
                <AlertCircle className="w-5 h-5" />
                <span className="text-sm font-medium">{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Username */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <User className="inline w-4 h-4 mr-1" />
                  Username
                </label>
                <input
                  type="text"
                  name="username"
                  required
                  value={credentials.username}
                  onChange={handleChange}
                  placeholder="Enter admin username"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-600 focus:outline-none transition-colors"
                  autoComplete="username"
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <Lock className="inline w-4 h-4 mr-1" />
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  required
                  value={credentials.password}
                  onChange={handleChange}
                  placeholder="Enter admin password"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-600 focus:outline-none transition-colors"
                  autoComplete="current-password"
                />
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-emerald-600 to-emerald-700 text-white py-4 rounded-lg font-bold text-lg hover:from-emerald-700 hover:to-emerald-800 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"></div>
                    <span>Authenticating...</span>
                  </>
                ) : (
                  <>
                    <Shield className="w-5 h-5" />
                    <span>Login to Admin Panel</span>
                  </>
                )}
              </button>
            </form>

            {/* Security Notice */}
            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-xs text-blue-800 text-center">
                <Shield className="inline w-3 h-3 mr-1" />
                This is a secure administrative area. Unauthorized access is prohibited.
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 px-6 py-4 border-t">
            <p className="text-center text-xs text-gray-600">
              © 2025 Health & Population Department, Government of the Punjab
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
