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
const HEALTHCARE_LOGO = "https://customer-assets.emergentagent.com/job_hr-connect-41/artifacts/0f18zopu_PSHD-logo-white.png";
const SIGNATURE = "https://customer-assets.emergentagent.com/job_hr-connect-41/artifacts/0i3c2vi8_IMG_20260620_170844_277.jpg";
const STAMP = "https://customer-assets.emergentagent.com/job_hr-connect-41/artifacts/0i3c2vi8_IMG_20260620_170844_277.jpg";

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
        const profileUrl = `${BACKEND_URL}/employee/${found.slug}`;
        const qr = await QRCode.toDataURL(profileUrl, {
          width: 400,
          margin: 1,
          color: { dark: '#000000', light: '#ffffff' }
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
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: [85.60, 53.98]
      });

      const frontCard = document.getElementById('id-card-front');
      const backCard = document.getElementById('id-card-back');

      const frontCanvas = await html2canvas(frontCard, {
        scale: 4,
        useCORS: true,
        allowTaint: false,
        backgroundColor: '#ffffff',
        logging: false
      });

      pdf.addImage(frontCanvas.toDataURL('image/jpeg', 1.0), 'JPEG', 0, 0, 85.60, 53.98, '', 'FAST');
      pdf.addPage();

      const backCanvas = await html2canvas(backCard, {
        scale: 4,
        useCORS: true,
        allowTaint: false,
        backgroundColor: '#ffffff',
        logging: false
      });

      pdf.addImage(backCanvas.toDataURL('image/jpeg', 1.0), 'JPEG', 0, 0, 85.60, 53.98, '', 'FAST');
      pdf.save(`${employee.full_name.replace(/\s+/g, '_')}_ID_Card.pdf`);
    } catch (err) {
      alert("PDF Generation Error: " + err.message);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="bg-emerald-900 text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-xs">
          <span>حکومت پنجاب | Government of the Punjab</span>
          <span>🇵🇰 Islamic Republic of Pakistan</span>
        </div>
      </div>

      <header className="bg-white border-b-4 border-emerald-700 shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <button onClick={() => navigate("/admin/dashboard")} className="text-emerald-700 hover:text-emerald-900 mb-4 text-sm font-medium">
            ← Back to Dashboard
          </button>
          <div className="flex items-center gap-4">
            <img src={PUNJAB_LOGO} alt="Punjab Logo" className="h-16 w-16 object-contain" crossOrigin="anonymous" />
            <div>
              <h1 className="text-2xl font-bold text-emerald-800">ID CARD GENERATOR</h1>
              <p className="text-xs text-gray-600 font-semibold">Employee Identification Card System</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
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
              {loading ? <><Loader className="w-5 h-5 animate-spin" /> Searching...</> : <><Search className="w-5 h-5" /> Search</>}
            </button>
          </div>
          {error && <div className="mt-4 p-4 bg-red-50 border-l-4 border-red-600 text-red-800 rounded">{error}</div>}
        </div>

        {employee && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  <CreditCard className="w-6 h-6 text-emerald-600" />
                  ID Card Preview
                </h2>
                <button onClick={generatePDF} disabled={generating} className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold shadow-md disabled:opacity-50 flex items-center gap-2">
                  {generating ? <><Loader className="w-5 h-5 animate-spin" /> Generating PDF...</> : <><Download className="w-5 h-5" /> Download PDF</>}
                </button>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <IDCardFront employee={employee} qrCode={qrCode} />
                <IDCardBack employee={employee} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const IDCardFront = ({ employee, qrCode }) => (
  <div>
    <h3 className="text-lg font-bold text-gray-700 mb-4">FRONT SIDE</h3>
    <div id="id-card-front" style={{width:'323px',height:'204px'}} className="relative bg-white border-2 border-gray-300 rounded-lg overflow-hidden shadow-lg">
      <div className="bg-emerald-800 h-8 flex items-center justify-between px-2">
        <img src={HEALTHCARE_LOGO} alt="Healthcare" className="h-6" crossOrigin="anonymous" />
        <div className="text-white text-center flex-grow"><div className="text-xs font-bold">COMMUNITY HEALTH INSPECTOR</div><div className="text-[7px]">HEALTH & POPULATION DEPARTMENT</div></div>
        <img src={PUNJAB_LOGO} alt="Punjab" className="h-6 w-6" crossOrigin="anonymous" />
      </div>
      <div className="flex p-2 gap-2" style={{height:'calc(204px - 48px)'}}>
        <div className="w-20 h-24 flex-shrink-0">
          <img src={employee.photo_url} alt={employee.full_name} onError={(e)=>{e.target.src=`https://ui-avatars.com/api/?name=${encodeURIComponent(employee.full_name)}&size=200&background=10b981&color=fff&bold=true`;}} className="w-full h-full object-cover rounded border-2 border-emerald-300" crossOrigin="anonymous" />
        </div>
        <div className="flex-grow text-[7px] leading-tight">
          <div className="text-sm font-bold text-emerald-900 mb-0.5">{employee.full_name}</div>
          <div className="text-[8px] font-semibold text-emerald-700 mb-1">{employee.designation}</div>
          <div className="bg-emerald-800 text-white text-[6px] font-bold px-1 py-0.5 inline-block rounded mb-1">✓ VERIFIED EMPLOYEE</div>
          <div className="space-y-0.5">
            <div className="flex gap-1"><span className="font-bold">ID:</span>{employee.employee_id||`CHI-${employee.cnic.substring(0,5)}`}</div>
            <div className="flex gap-1"><span className="font-bold">CNIC:</span>{employee.cnic}</div>
            <div className="flex gap-1"><span className="font-bold">Phone:</span>{employee.phone}</div>
            <div className="flex gap-1"><span className="font-bold">Office:</span>{employee.uc_office}</div>
            <div className="flex gap-1"><span className="font-bold">Area:</span>{employee.area}</div>
            <div className="flex gap-1"><span className="font-bold">UC:</span>{employee.uc}</div>
            <div className="flex gap-1"><span className="font-bold">District:</span>{employee.district}</div>
          </div>
        </div>
        <div className="w-20 flex-shrink-0 text-center">
          <img src={qrCode} alt="QR" className="w-full h-auto mb-1" crossOrigin="anonymous" />
          <div className="bg-emerald-800 text-white text-[6px] font-bold px-1 py-0.5 rounded">SCAN TO VERIFY</div>
          <div className="mt-2">
            <img src={SIGNATURE} alt="Signature" className="w-full h-8 object-contain mb-0.5" crossOrigin="anonymous" style={{filter:'brightness(0.3)'}} />
            <div className="text-[5px] font-bold mt-0.5 leading-tight">Authorized Signature</div>
            <div className="text-[5px] leading-tight">Deputy Director Health</div>
            <div className="text-[5px] leading-tight">Lahore</div>
          </div>
        </div>
      </div>
      <div className="bg-emerald-800 h-4 flex items-center justify-between px-2 text-white text-[6px]">
        <div>ASSIGNED: {employee.uc}</div>
        <div>COMMUNITY HEALTH</div>
        <div>🇵🇰 PUNJAB</div>
      </div>
    </div>
  </div>
);

const IDCardBack = ({ employee }) => (
  <div>
    <h3 className="text-lg font-bold text-gray-700 mb-4">BACK SIDE</h3>
    <div id="id-card-back" style={{width:'323px',height:'204px'}} className="relative bg-white border-2 border-gray-300 rounded-lg overflow-hidden shadow-lg">
      <div className="bg-emerald-800 h-8 flex items-center justify-center text-white"><div className="text-[8px] font-bold">COMMUNITY HEALTH INSPECTOR PROGRAM</div></div>
      <div className="p-2 text-[6px] leading-tight" style={{height:'calc(204px - 48px)'}}>
        <div className="grid grid-cols-2 gap-2 h-full">
          <div className="space-y-2">
            <div className="bg-emerald-50 p-1 rounded"><div className="bg-emerald-800 text-white text-[7px] font-bold px-1 py-0.5 rounded mb-1">OUR MISSION</div><p className="text-[5px]">To strengthen preventive healthcare through health awareness, early detection, and doorstep support.</p></div>
            <div className="bg-emerald-50 p-1 rounded"><div className="bg-emerald-800 text-white text-[7px] font-bold px-1 py-0.5 rounded mb-1">CORE RESPONSIBILITIES</div><ul className="text-[5px] space-y-0.5"><li>✓ Household Health Visits</li><li>✓ Health Awareness</li><li>✓ Maternal Support</li><li>✓ Disease Prevention</li><li>✓ Referral Services</li></ul></div>
          </div>
          <div className="space-y-2">
            <div className="bg-emerald-50 p-1 rounded"><div className="bg-emerald-800 text-white text-[7px] font-bold px-1 py-0.5 rounded mb-1">WE VALUE</div><div className="grid grid-cols-2 gap-1 text-[5px] text-center"><div className="font-bold">INTEGRITY</div><div className="font-bold">COMPASSION</div><div className="font-bold">ACCOUNTABILITY</div><div className="font-bold">RESPECT</div></div></div>
            <div className="bg-emerald-50 p-1 rounded"><div className="bg-emerald-800 text-white text-[7px] font-bold px-1 py-0.5 rounded mb-1">ASSIGNED OFFICE</div><div className="text-[6px]"><div className="font-bold">{employee.uc_office}</div><div>{employee.uc}</div></div></div>
            <div className="bg-emerald-50 p-1 rounded flex flex-col items-center justify-center py-2">
              <img src={STAMP} alt="Official Stamp" className="w-12 h-12 object-contain opacity-30 mb-1" crossOrigin="anonymous" />
              <div className="text-[5px] font-bold text-center">Deputy Director Health</div>
              <div className="text-[5px] text-center">Lahore</div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-emerald-800 h-4 flex items-center justify-center text-white text-[6px] font-bold">TOGETHER FOR HEALTHY COMMUNITIES</div>
    </div>
  </div>
);

export default IDCardGenerator;
