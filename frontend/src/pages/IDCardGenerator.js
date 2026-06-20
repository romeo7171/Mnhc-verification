import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { CreditCard, Download, Search, Loader } from "lucide-react";
import QRCode from "qrcode";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

// Print-specific CSS
const printStyles = `
  @media print {
    body * {
      visibility: hidden;
    }
    
    #id-card-front, #id-card-back, 
    #id-card-front *, #id-card-back * {
      visibility: visible;
    }
    
    #id-card-front {
      position: absolute;
      left: 0;
      top: 0;
      page-break-after: always;
    }
    
    #id-card-back {
      position: absolute;
      left: 0;
      top: 0;
      page-break-before: always;
    }
    
    @page {
      size: 85.6mm 53.98mm;
      margin: 0;
    }
    
    #id-card-front, #id-card-back {
      width: 85.6mm !important;
      height: 53.98mm !important;
      transform: scale(1);
      transform-origin: top left;
    }
  }
`;

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// GREEN CIRCULAR PRIMARY & SECONDARY HEALTHCARE LOGO
const HEALTHCARE_DEPT_LOGO = "https://customer-assets.emergentagent.com/job_hr-connect-41/artifacts/8sq6n3k5_images%20%2819%29.jpeg";
const CHI_LOGO = "https://customer-assets.emergentagent.com/job_hr-connect-41/artifacts/0f18zopu_PSHD-logo-white.png";
// NEW DEPUTY SIGNATURE - Using the correct one from reference card
const DEPUTY_SIGNATURE = "https://customer-assets.emergentagent.com/job_hr-connect-41/artifacts/knkgat20_Screenshot_20260620-183530_1.png";
// Watermark
const WATERMARK_LOGO = "https://customer-assets.emergentagent.com/job_hr-connect-41/artifacts/8sq6n3k5_images%20%2819%29.jpeg";

// PVC Card Dimensions
const CARD_WIDTH_MM = 85.6;
const CARD_HEIGHT_MM = 53.98;
const DPI = 300;
const CARD_WIDTH_PX = Math.round((CARD_WIDTH_MM / 25.4) * DPI);
const CARD_HEIGHT_PX = Math.round((CARD_HEIGHT_MM / 25.4) * DPI);

const IDCardGenerator = () => {
  const navigate = useNavigate();
  const [cnic, setCnic] = useState("");
  const [employee, setEmployee] = useState(null);
  const [qrCode, setQrCode] = useState("");
  const [error, setError] = useState("");
  const [generating, setGenerating] = useState(false);

  const searchEmployee = async () => {
    if (!cnic) {
      setError("Please enter CNIC");
      return;
    }

    setError("");
    setEmployee(null);
    setQrCode("");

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
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const generatePDF = async () => {
    setGenerating(true);
    try {
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: [CARD_WIDTH_MM, CARD_HEIGHT_MM]
      });

      const frontCard = document.getElementById('id-card-front');
      const backCard = document.getElementById('id-card-back');

      if (!frontCard || !backCard) {
        throw new Error('ID card elements not found');
      }

      const frontCanvas = await html2canvas(frontCard, {
        scale: 5,
        useCORS: true,
        allowTaint: false,
        backgroundColor: '#ffffff',
        logging: false,
        imageTimeout: 0
      });

      pdf.addImage(
        frontCanvas.toDataURL('image/png', 1.0), 
        'PNG', 
        0, 0, 
        CARD_WIDTH_MM, CARD_HEIGHT_MM, 
        '', 
        'FAST'
      );
      
      pdf.addPage();

      const backCanvas = await html2canvas(backCard, {
        scale: 5,
        useCORS: true,
        allowTaint: false,
        backgroundColor: '#ffffff',
        logging: false,
        imageTimeout: 0
      });

      pdf.addImage(
        backCanvas.toDataURL('image/png', 1.0), 
        'PNG', 
        0, 0, 
        CARD_WIDTH_MM, CARD_HEIGHT_MM, 
        '', 
        'FAST'
      );
      
      const filename = `${employee.full_name.replace(/\s+/g, '_')}_ID_Card.pdf`;
      pdf.save(filename);
      
      alert('✅ PDF downloaded successfully!');
    } catch (err) {
      console.error('PDF Generation Error:', err);
      alert(`❌ PDF Generation Error: ${err.message}`);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <style>{printStyles}</style>
      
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
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <CreditCard className="w-10 h-10 text-emerald-700" />
              <div>
                <h1 className="text-2xl font-bold text-gray-800">ID Card Generator</h1>
                <p className="text-sm text-gray-600">Generate professional CHI ID cards</p>
              </div>
            </div>
            <img src={HEALTHCARE_DEPT_LOGO} alt="Healthcare" className="h-16" crossOrigin="anonymous" />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Search Employee by CNIC</h2>
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Enter CNIC (e.g., 35202-8729740-0)"
              value={cnic}
              onChange={(e) => setCnic(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && searchEmployee()}
              className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-600 focus:outline-none"
            />
            <button
              onClick={searchEmployee}
              className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-semibold shadow-md flex items-center gap-2"
            >
              <Search className="w-5 h-5" />
              Search
            </button>
          </div>
          {error && <p className="mt-3 text-red-600 font-medium">{error}</p>}
        </div>

        {employee && qrCode && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <CreditCard className="w-6 h-6 text-emerald-600" />
                ID Card Preview
              </h2>
              <div className="flex gap-3">
                <button 
                  onClick={handlePrint} 
                  className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-semibold shadow-md flex items-center gap-2"
                >
                  <span>🖨️</span>
                  <span>Print Card</span>
                </button>
                <button 
                  onClick={generatePDF} 
                  disabled={generating} 
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold shadow-md disabled:opacity-50 flex items-center gap-2"
                >
                  {generating ? <><Loader className="w-5 h-5 animate-spin" /> Generating PDF...</> : <><Download className="w-5 h-5" /> Download PDF</>}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8">
              <IDCardFront employee={employee} qrCode={qrCode} />
              <IDCardBack employee={employee} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

// FRONT CARD - EXACT REFERENCE DESIGN
const IDCardFront = ({ employee, qrCode }) => (
  <div>
    <h3 className="text-lg font-bold text-gray-700 mb-4">FRONT SIDE</h3>
    <div id="id-card-front" style={{width:'646px',height:'408px',background:'linear-gradient(135deg, #f5f5f5 0%, #ffffff 100%)'}} className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-gray-300">
      
      {/* Green decorative wave at bottom */}
      <div className="absolute bottom-0 left-0 w-full h-32" style={{background:'linear-gradient(to right, #0B4F0B 0%, #2E7D2E 100%)', clipPath:'ellipse(100% 55% at 50% 100%)'}}></div>
      
      {/* Left Green Panel with curve */}
      <div className="absolute left-0 top-0 bottom-0" style={{width:'145px', background:'#0B4F0B', clipPath:'polygon(0 0, 100% 0, 85% 100%, 0 100%)'}}>
        {/* Logo */}
        <div className="pt-4 px-3 flex justify-center">
          <div className="w-16 h-16 bg-white rounded-lg p-1.5 shadow-md">
            <img src={HEALTHCARE_DEPT_LOGO} alt="Healthcare" className="w-full h-full object-contain" crossOrigin="anonymous" />
          </div>
        </div>
        
        {/* Text CM PUNJAB style (but without CM text since removed) */}
        <div className="mt-1 text-center">
          <div className="text-white text-[7px] font-bold">GOVT PUNJAB</div>
        </div>
        
        {/* Employee Photo */}
        <div className="mt-4 px-5">
          <div className="w-full h-32 bg-white border-2 border-white rounded-sm shadow-lg overflow-hidden">
            <img 
              src={employee.photo_url} 
              alt={employee.full_name}
              onError={(e)=>{e.target.src=`https://ui-avatars.com/api/?name=${encodeURIComponent(employee.full_name)}&size=200&background=0B4F0B&color=fff&bold=true`;}} 
              className="w-full h-full object-cover" 
              crossOrigin="anonymous" 
            />
          </div>
        </div>
        
        {/* Verified section */}
        <div className="mt-3 text-center px-2">
          <div className="text-white text-[14px] italic font-serif">Verified</div>
          <div className="text-white text-[7px] font-bold mt-0.5">AUTHORIZED</div>
          <div className="text-white text-[7px] font-bold">HEALTH OFFICER</div>
        </div>
      </div>
      
      {/* Main Content Area */}
      <div className="absolute left-36 right-0 top-0 bottom-0 p-4">
        {/* Header */}
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <div className="text-[11px] font-bold text-gray-900 mb-0.5">COMMUNITY HEALTH INSPECTOR (LHV)</div>
            <div className="text-[8px] text-gray-700 font-medium">HEALTH & POPULATION DEPARTMENT</div>
            <div className="bg-emerald-800 inline-block px-2 py-0.5 rounded text-white text-[6px] font-bold mt-1">
              GOVERNMENT OF THE PUNJAB
            </div>
          </div>
          <div className="ml-2">
            <img src={CHI_LOGO} alt="CHI" className="h-10" crossOrigin="anonymous" />
          </div>
        </div>
        
        {/* Employee Name */}
        <div className="mt-3 mb-2">
          <div className="text-[18px] font-extrabold text-emerald-900 leading-tight uppercase">{employee.full_name}</div>
          <div className="text-[10px] text-gray-700 font-medium">{employee.designation}</div>
        </div>
        
        {/* Employee Details */}
        <div className="space-y-1 text-[9px]">
          <div className="flex items-center gap-2">
            <span className="text-gray-600 font-semibold w-28">🔹 CNIC</span>
            <span className="font-medium text-gray-900">: {employee.cnic}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-600 font-semibold w-28">📞 Phone</span>
            <span className="font-medium text-gray-900">: {employee.phone}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-600 font-semibold w-28">🏥 Assigned Facility</span>
            <span className="font-medium text-gray-900">: {employee.uc_office}</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-gray-600 font-semibold w-28">📍 Address</span>
            <span className="font-medium text-gray-900 text-[8px] leading-tight">: {employee.area}, {employee.uc}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-600 font-semibold w-28">🏘️ Union Council</span>
            <span className="font-medium text-gray-900">: {employee.uc}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-600 font-semibold w-28">🏛️ District</span>
            <span className="font-medium text-gray-900">: {employee.district}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-600 font-semibold w-28">📅 Valid Until</span>
            <span className="font-medium text-gray-900">: 31 March 2027</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-600 font-semibold w-28">✅ Status</span>
            <span className="inline-block bg-emerald-700 text-white px-2 py-0.5 rounded text-[8px] font-bold">ACTIVE PROFILE</span>
          </div>
        </div>
      </div>
      
      {/* QR Code - Bottom Right */}
      <div className="absolute bottom-16 right-4">
        <div className="bg-white p-2 rounded-lg shadow-lg border-2 border-emerald-800">
          <img src={qrCode} alt="QR" className="w-20 h-20" crossOrigin="anonymous" />
          <div className="bg-emerald-800 text-white text-[8px] font-bold text-center py-1 rounded mt-1">
            SCAN TO<br/>VIEW PROFILE
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 bg-emerald-900 text-white text-[10px] font-bold text-center py-2 flex items-center justify-center gap-2">
        <span>🛡️</span>
        <span>SERVING COMMUNITIES • IMPROVING HEALTH • BUILDING A BETTER FUTURE</span>
      </div>
    </div>
  </div>
);

// BACK CARD - EXACT REFERENCE DESIGN
const IDCardBack = ({ employee }) => (
  <div>
    <h3 className="text-lg font-bold text-gray-700 mb-4">BACK SIDE</h3>
    <div id="id-card-back" style={{width:'646px',height:'408px',background:'linear-gradient(135deg, #f5f5f5 0%, #ffffff 100%)'}} className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-gray-300">
      
      {/* Watermark */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
        <img src={WATERMARK_LOGO} alt="Watermark" className="h-64 w-64 object-contain" crossOrigin="anonymous" />
      </div>
      
      {/* Header */}
      <div className="relative bg-emerald-900 text-white text-center py-3 border-b-2 border-emerald-700">
        <div className="text-[13px] font-black uppercase tracking-wider">COMMUNITY HEALTH INSPECTOR PROGRAM</div>
      </div>
      
      {/* Main Content */}
      <div className="relative p-5">
        <div className="grid grid-cols-2 gap-4">
          {/* Left Column */}
          <div className="space-y-3">
            {/* Mission */}
            <div className="bg-white rounded-lg p-3 shadow-md border border-gray-200">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-7 h-7 bg-emerald-800 rounded-full flex items-center justify-center text-white text-[14px]">🎯</div>
                <div className="text-[11px] font-black text-emerald-900 uppercase">Our Mission</div>
              </div>
              <p className="text-[9px] text-gray-800 leading-relaxed">
                To strengthen preventive healthcare and improve community well-being through health awareness, early detection, digital profiling and doorstep support.
              </p>
            </div>
            
            {/* Assigned Office */}
            <div className="bg-white rounded-lg p-3 shadow-md border border-gray-200">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-7 h-7 bg-emerald-800 rounded-full flex items-center justify-center text-white text-[14px]">🏢</div>
                <div className="text-[11px] font-black text-emerald-900 uppercase">Assigned Office</div>
              </div>
              <div className="text-center py-2">
                <div className="text-[28px] mb-1">🏛️</div>
                <div className="text-[11px] font-black text-gray-900">{employee.uc_office}</div>
                <div className="text-[9px] text-gray-700">{employee.uc}</div>
                <div className="text-[8px] text-gray-600">District {employee.district}</div>
              </div>
            </div>
            
            {/* Our Values */}
            <div className="bg-white rounded-lg p-3 shadow-md border border-gray-200">
              <div className="text-[10px] font-black text-emerald-900 uppercase mb-2 text-center">Our Values</div>
              <div className="grid grid-cols-4 gap-2 text-center text-[7px]">
                <div>
                  <div className="text-[18px] mb-0.5">⚖️</div>
                  <div className="font-bold text-gray-900">INTEGRITY</div>
                </div>
                <div>
                  <div className="text-[18px] mb-0.5">❤️</div>
                  <div className="font-bold text-gray-900">COMPASSION</div>
                </div>
                <div>
                  <div className="text-[18px] mb-0.5">🤝</div>
                  <div className="font-bold text-gray-900">ACCOUNTABILITY</div>
                </div>
                <div>
                  <div className="text-[18px] mb-0.5">🙏</div>
                  <div className="font-bold text-gray-900">RESPECT</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Column */}
          <div className="space-y-3">
            {/* Core Responsibilities */}
            <div className="bg-white rounded-lg p-3 shadow-md border border-gray-200">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-7 h-7 bg-emerald-800 rounded-full flex items-center justify-center text-white text-[14px]">📋</div>
                <div className="text-[11px] font-black text-emerald-900 uppercase">Core Responsibilities</div>
              </div>
              <ul className="space-y-1 text-[8px] text-gray-800">
                <li className="flex items-center gap-1">
                  <span className="text-emerald-700">✓</span>
                  <span>Household Health Visits</span>
                </li>
                <li className="flex items-center gap-1">
                  <span className="text-emerald-700">✓</span>
                  <span>Community Health Awareness</span>
                </li>
                <li className="flex items-center gap-1">
                  <span className="text-emerald-700">✓</span>
                  <span>Maternal & Child Health Support</span>
                </li>
                <li className="flex items-center gap-1">
                  <span className="text-emerald-700">✓</span>
                  <span>Digital Health Profiling</span>
                </li>
                <li className="flex items-center gap-1">
                  <span className="text-emerald-700">✓</span>
                  <span>Disease Prevention & Early Detection</span>
                </li>
                <li className="flex items-center gap-1">
                  <span className="text-emerald-700">✓</span>
                  <span>Referral & Follow-up Services</span>
                </li>
              </ul>
            </div>
            
            {/* Deputy Signature */}
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-lg p-3 shadow-md border border-gray-300">
              <div className="text-[9px] font-bold text-gray-700 text-center mb-2 uppercase">Authorized By</div>
              <div className="bg-white p-2 rounded border border-gray-300 mb-2 flex items-center justify-center" style={{height:'65px'}}>
                <img 
                  src={DEPUTY_SIGNATURE} 
                  alt="Deputy Signature" 
                  className="max-w-full max-h-full object-contain" 
                  crossOrigin="anonymous" 
                />
              </div>
              <div className="text-[9px] font-black text-gray-900 text-center leading-tight">
                Deputy District Health Officer
              </div>
              <div className="text-[7px] text-gray-600 text-center">District Health Authority, Lahore</div>
            </div>
            
            {/* Helpline */}
            <div className="bg-emerald-800 rounded-lg p-2 text-center shadow-md">
              <div className="text-white text-[8px] font-bold mb-1">HELPLINE</div>
              <div className="flex items-center justify-center gap-2">
                <span className="text-white text-[20px]">☎️</span>
                <span className="text-white text-[24px] font-black">1033</span>
              </div>
              <div className="text-white text-[7px] mt-1">www.pshealth.punjab.gov.pk</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 bg-emerald-900 text-white text-center py-2 flex items-center justify-center gap-2 border-t-2 border-emerald-700">
        <span className="text-[9px]">🇵🇰</span>
        <span className="text-[9px] font-bold">HEALTH & POPULATION DEPARTMENT, GOVERNMENT OF THE PUNJAB</span>
        <span className="text-[8px] mr-2">صحت مند معاشرہ، خوشحال پنجاب</span>
      </div>
    </div>
  </div>
);

export default IDCardGenerator;
