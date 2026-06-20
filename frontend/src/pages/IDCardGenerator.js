import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { CreditCard, Download, Search, Loader } from "lucide-react";
import QRCode from "qrcode";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;
const PUNJAB_LOGO = "https://customer-assets.emergentagent.com/job_hr-connect-41/artifacts/b3wqa85h_png-clipart-government-of-punjab-pakistan-project-management-unit-primary-secondary-health-department-chief-minister-others-leaf-company%20%281%29.png";

const IDCardGenerator = () => {
  const navigate = useNavigate();
  const [cnic, setCnic] = useState("");
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [qrCode, setQrCode] = useState("");
  const [error, setError] = useState("");

  const searchEmployee = async () => {
    if (!cnic.trim()) {
      setError("Please enter CNIC number");
      return;
    }

    setLoading(true);
    setError("");
    setEmployee(null);

    try {
      const response = await axios.get(`${API}/employees`);
      const found = response.data.find(emp => emp.cnic === cnic.trim());

      if (found) {
        setEmployee(found);
        // Generate QR code for employee profile URL
        const profileUrl = `${window.location.origin}/employee/${found.slug}`;
        const qr = await QRCode.toDataURL(profileUrl, {
          width: 300,
          margin: 1,
          color: {
            dark: '#000000',
            light: '#ffffff'
          }
        });
        setQrCode(qr);
      } else {
        setError("Employee not found with this CNIC");
      }
    } catch (err) {
      setError("Error searching employee: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const generatePDF = async () => {
    setGenerating(true);
    try {
      const frontCard = document.getElementById('id-card-front');
      const backCard = document.getElementById('id-card-back');

      // CR80 card size: 85.60mm x 53.98mm = 323.15px x 204px at 96 DPI
      // For print quality, we'll use 3x: 969px x 612px
      const cardWidth = 969;
      const cardHeight = 612;

      // Capture front
      const frontCanvas = await html2canvas(frontCard, {
        scale: 3,
        width: cardWidth / 3,
        height: cardHeight / 3,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff'
      });

      // Capture back
      const backCanvas = await html2canvas(backCard, {
        scale: 3,
        width: cardWidth / 3,
        height: cardHeight / 3,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff'
      });

      // Create PDF - Portrait orientation, CR80 size
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: [85.60, 53.98]
      });

      // Add front card
      pdf.addImage(
        frontCanvas.toDataURL('image/jpeg', 1.0),
        'JPEG',
        0,
        0,
        85.60,
        53.98
      );

      // Add new page for back
      pdf.addPage();
      pdf.addImage(
        backCanvas.toDataURL('image/jpeg', 1.0),
        'JPEG',
        0,
        0,
        85.60,
        53.98
      );

      // Save PDF
      pdf.save(`${employee.full_name}_ID_Card.pdf`);
    } catch (err) {
      alert("Error generating PDF: " + err.message);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-emerald-900 text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-xs">
          <span>حکومت پنجاب | Government of the Punjab</span>
          <span>🇵🇰 Islamic Republic of Pakistan</span>
        </div>
      </div>

      <header className="bg-white border-b-4 border-emerald-700 shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <button
            onClick={() => navigate("/admin/dashboard")}
            className="text-emerald-700 hover:text-emerald-900 mb-4 text-sm font-medium"
          >
            ← Back to Dashboard
          </button>

          <div className="flex items-center gap-4">
            <img src={PUNJAB_LOGO} alt="Punjab Logo" className="h-16 w-16 object-contain" />
            <div>
              <h1 className="text-2xl font-bold text-emerald-800">ID CARD GENERATOR</h1>
              <p className="text-xs text-gray-600 font-semibold">Employee Identification Card System</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Search Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Search className="w-6 h-6 text-emerald-600" />
            Search Employee by CNIC
          </h2>

          <div className="flex gap-4">
            <input
              type="text"
              value={cnic}
              onChange={(e) => setCnic(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && searchEmployee()}
              placeholder="Enter CNIC (e.g., 12345-1234567-1)"
              className="flex-grow px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-600 focus:outline-none"
            />
            <button
              onClick={searchEmployee}
              disabled={loading}
              className="px-8 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-semibold shadow-md disabled:opacity-50 flex items-center gap-2"
            >
              {loading ? (
                <>
                  <Loader className="w-5 h-5 animate-spin" />
                  Searching...
                </>
              ) : (
                <>
                  <Search className="w-5 h-5" />
                  Search
                </>
              )}
            </button>
          </div>

          {error && (
            <div className="mt-4 p-4 bg-red-50 border-l-4 border-red-600 text-red-800 rounded">
              {error}
            </div>
          )}
        </div>

        {/* ID Card Preview & Generate */}
        {employee && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  <CreditCard className="w-6 h-6 text-emerald-600" />
                  ID Card Preview
                </h2>
                <button
                  onClick={generatePDF}
                  disabled={generating}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold shadow-md disabled:opacity-50 flex items-center gap-2"
                >
                  {generating ? (
                    <>
                      <Loader className="w-5 h-5 animate-spin" />
                      Generating PDF...
                    </>
                  ) : (
                    <>
                      <Download className="w-5 h-5" />
                      Download PDF
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Front Card */}
                <IDCardFront employee={employee} qrCode={qrCode} />

                {/* Back Card */}
                <IDCardBack employee={employee} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ID Card Front Component
const IDCardFront = ({ employee, qrCode }) => {
  return (
    <div>
      <h3 className="text-lg font-bold text-gray-700 mb-4">FRONT SIDE</h3>
      <div
        id="id-card-front"
        className="relative bg-white border-2 border-gray-300 rounded-lg overflow-hidden"
        style={{
          width: '323px',
          height: '204px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}
      >
        {/* Green Header */}
        <div className="bg-emerald-800 h-8 flex items-center justify-between px-2">
          <img src={PUNJAB_LOGO} alt="Logo" className="h-6 w-6" />
          <div className="text-white text-center flex-grow">
            <div className="text-xs font-bold">COMMUNITY HEALTH INSPECTOR (CHI)</div>
            <div className="text-[7px]">HEALTH & POPULATION DEPARTMENT</div>
            <div className="text-[6px] bg-emerald-900 inline-block px-2 rounded">GOVERNMENT OF THE PUNJAB</div>
          </div>
          <img src={PUNJAB_LOGO} alt="Health" className="h-6 w-6" />
        </div>

        {/* Main Content */}
        <div className="flex p-2 gap-2" style={{ height: 'calc(204px - 48px)' }}>
          {/* Photo */}
          <div className="w-20 h-24 flex-shrink-0">
            <img
              src={employee.photo_url}
              alt={employee.full_name}
              onError={(e) => {
                e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(employee.full_name)}&size=200&background=10b981&color=fff&bold=true`;
              }}
              className="w-full h-full object-cover rounded border-2 border-emerald-300"
            />
          </div>

          {/* Details */}
          <div className="flex-grow text-[7px] leading-tight">
            <div className="text-sm font-bold text-emerald-900 mb-0.5">{employee.full_name}</div>
            <div className="text-[8px] font-semibold text-emerald-700 mb-1">{employee.designation}</div>
            <div className="bg-emerald-800 text-white text-[6px] font-bold px-1 py-0.5 inline-block rounded mb-1">
              ✓ VERIFIED EMPLOYEE
            </div>

            <div className="space-y-0.5">
              <div className="flex gap-1"><span className="font-bold">📋 Employee ID:</span> {employee.employee_id || `CHI-${employee.cnic.substring(0,5)}`}</div>
              <div className="flex gap-1"><span className="font-bold">🆔 CNIC:</span> {employee.cnic}</div>
              <div className="flex gap-1"><span className="font-bold">📞 Phone:</span> {employee.phone}</div>
              <div className="flex gap-1"><span className="font-bold">🏢 Workplace:</span> {employee.uc_office}</div>
              <div className="flex gap-1"><span className="font-bold">📍 Area:</span> {employee.area}</div>
              <div className="flex gap-1"><span className="font-bold">🗺️ Union Council:</span> {employee.uc}</div>
              <div className="flex gap-1"><span className="font-bold">🏙️ District:</span> {employee.district}</div>
            </div>
          </div>

          {/* QR Code */}
          <div className="w-16 flex-shrink-0 text-center">
            <div className="text-[8px] font-bold text-emerald-800 mb-1">CHI LOGO</div>
            <div className="text-[6px] mb-1">SERVING COMMUNITY</div>
            <img src={qrCode} alt="QR" className="w-full h-auto mb-1" />
            <div className="bg-emerald-800 text-white text-[5px] font-bold px-1 py-0.5 rounded">
              SCAN TO VERIFY
            </div>
            <div className="text-[6px] mt-1">
              <div className="font-bold">Signature</div>
              <div className="italic text-emerald-700">Health Officer</div>
            </div>
          </div>
        </div>

        {/* Green Footer */}
        <div className="bg-emerald-800 h-4 flex items-center justify-between px-2 text-white text-[6px]">
          <div>🛡️ ASSIGNED AREA: {employee.uc}</div>
          <div>DEDICATED TO COMMUNITY HEALTH</div>
          <div>🇵🇰 PUNJAB PAKISTAN</div>
        </div>
      </div>
    </div>
  );
};

// ID Card Back Component
const IDCardBack = ({ employee }) => {
  return (
    <div>
      <h3 className="text-lg font-bold text-gray-700 mb-4">BACK SIDE</h3>
      <div
        id="id-card-back"
        className="relative bg-white border-2 border-gray-300 rounded-lg overflow-hidden"
        style={{
          width: '323px',
          height: '204px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}
      >
        {/* Green Header */}
        <div className="bg-emerald-800 h-8 flex items-center justify-center text-white">
          <div className="text-[8px] font-bold">COMMUNITY HEALTH INSPECTOR PROGRAM</div>
        </div>

        {/* Content */}
        <div className="p-2 text-[6px] leading-tight" style={{ height: 'calc(204px - 48px)' }}>
          <div className="grid grid-cols-2 gap-2 h-full">
            {/* Left Column */}
            <div className="space-y-2">
              {/* Mission */}
              <div className="bg-emerald-50 p-1 rounded">
                <div className="bg-emerald-800 text-white text-[7px] font-bold px-1 py-0.5 rounded mb-1 inline-block">
                  OUR MISSION
                </div>
                <p className="text-[5px] leading-snug">
                  To strengthen preventive healthcare and improve community well-being through health awareness, early detection, digital profiling and doorstep support.
                </p>
              </div>

              {/* Core Responsibilities */}
              <div className="bg-emerald-50 p-1 rounded">
                <div className="bg-emerald-800 text-white text-[7px] font-bold px-1 py-0.5 rounded mb-1 inline-block">
                  CORE RESPONSIBILITIES
                </div>
                <ul className="text-[5px] space-y-0.5">
                  <li>✓ Household Health Visits</li>
                  <li>✓ Community Health Awareness</li>
                  <li>✓ Maternal & Child Health Support</li>
                  <li>✓ Digital Health Profiling</li>
                  <li>✓ Disease Prevention & Early Detection</li>
                  <li>✓ Referral & Follow-up Services</li>
                </ul>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-2">
              {/* Values */}
              <div className="bg-emerald-50 p-1 rounded">
                <div className="bg-emerald-800 text-white text-[7px] font-bold px-1 py-0.5 rounded mb-1 inline-block">
                  WE VALUE
                </div>
                <div className="grid grid-cols-2 gap-1 text-[5px]">
                  <div className="text-center">
                    <div className="font-bold">INTEGRITY</div>
                  </div>
                  <div className="text-center">
                    <div className="font-bold">COMPASSION</div>
                  </div>
                  <div className="text-center">
                    <div className="font-bold">ACCOUNTABILITY</div>
                  </div>
                  <div className="text-center">
                    <div className="font-bold">RESPECT</div>
                  </div>
                </div>
              </div>

              {/* Working For */}
              <div className="bg-emerald-50 p-1 rounded">
                <div className="bg-emerald-800 text-white text-[7px] font-bold px-1 py-0.5 rounded mb-1 inline-block">
                  WORKING FOR
                </div>
                <div className="grid grid-cols-3 gap-1 text-[5px]">
                  <div className="text-center">
                    <div className="font-bold">HEALTHY FAMILIES</div>
                  </div>
                  <div className="text-center">
                    <div className="font-bold">STRONGER COMMUNITIES</div>
                  </div>
                  <div className="text-center">
                    <div className="font-bold">BETTER PUNJAB</div>
                  </div>
                </div>
              </div>

              {/* Office */}
              <div className="bg-emerald-50 p-1 rounded">
                <div className="bg-emerald-800 text-white text-[7px] font-bold px-1 py-0.5 rounded mb-1 inline-block">
                  ASSIGNED OFFICE
                </div>
                <div className="text-[6px]">
                  <div className="font-bold">{employee.uc_office}</div>
                  <div>{employee.uc}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-emerald-800 h-4 flex items-center justify-center text-white text-[6px] font-bold">
          TOGETHER FOR HEALTHY COMMUNITIES
        </div>
      </div>
    </div>
  );
};

export default IDCardGenerator;
