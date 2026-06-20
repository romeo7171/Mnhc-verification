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
    /* Hide everything except cards */
    body * {
      visibility: hidden;
    }
    
    #id-card-front, #id-card-back, 
    #id-card-front *, #id-card-back * {
      visibility: visible;
    }
    
    /* Position cards for print */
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
    
    /* Ensure exact PVC card size */
    @page {
      size: 85.6mm 53.98mm;
      margin: 0;
    }
    
    /* Scale cards to fit page */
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
const PUNJAB_LOGO = "https://customer-assets.emergentagent.com/job_hr-connect-41/artifacts/b3wqa85h_png-clipart-government-of-punjab-pakistan-project-management-unit-primary-secondary-health-department-chief-minister-others-leaf-company%20%281%29.png";
const HEALTHCARE_LOGO = "https://customer-assets.emergentagent.com/job_hr-connect-41/artifacts/0f18zopu_PSHD-logo-white.png";
const DEPUTY_SIGNATURE = "https://customer-assets.emergentagent.com/job_hr-connect-41/artifacts/knkgat20_Screenshot_20260620-183530_1.png";
const GOVT_STAMP = "https://customer-assets.emergentagent.com/job_hr-connect-41/artifacts/b3wqa85h_png-clipart-government-of-punjab-pakistan-project-management-unit-primary-secondary-health-department-chief-minister-others-leaf-company%20%281%29.png";

// PVC CNIC Card Standard Dimensions (in mm)
const CARD_WIDTH_MM = 85.6;
const CARD_HEIGHT_MM = 53.98;
// Convert to pixels for display (at 300 DPI for print quality)
const DPI = 300;
const CARD_WIDTH_PX = Math.round((CARD_WIDTH_MM / 25.4) * DPI);  // ~1011px
const CARD_HEIGHT_PX = Math.round((CARD_HEIGHT_MM / 25.4) * DPI); // ~637px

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

  const handlePrint = () => {
    window.print();
  };

  const generatePDF = async () => {
    setGenerating(true);
    try {
      // Create PDF with exact PVC card dimensions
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

      // Capture front card with high quality for print
      const frontCanvas = await html2canvas(frontCard, {
        scale: 5,  // Higher scale for better print quality
        useCORS: true,
        allowTaint: false,
        backgroundColor: '#ffffff',
        logging: false,
        imageTimeout: 0
      });

      // Add front card to PDF
      pdf.addImage(
        frontCanvas.toDataURL('image/png', 1.0), 
        'PNG', 
        0, 0, 
        CARD_WIDTH_MM, CARD_HEIGHT_MM, 
        '', 
        'FAST'
      );
      
      // Add new page for back card
      pdf.addPage();

      // Capture back card with high quality
      const backCanvas = await html2canvas(backCard, {
        scale: 5,  // Higher scale for better print quality
        useCORS: true,
        allowTaint: false,
        backgroundColor: '#ffffff',
        logging: false,
        imageTimeout: 0
      });

      // Add back card to PDF
      pdf.addImage(
        backCanvas.toDataURL('image/png', 1.0), 
        'PNG', 
        0, 0, 
        CARD_WIDTH_MM, CARD_HEIGHT_MM, 
        '', 
        'FAST'
      );
      
      // Save PDF with employee name
      const filename = `${employee.full_name.replace(/\s+/g, '_')}_ID_Card.pdf`;
      pdf.save(filename);
      
      alert('✅ PDF downloaded successfully! Print karne ke liye open karein.');
    } catch (err) {
      console.error('PDF Generation Error:', err);
      alert(`❌ PDF Generation Error: ${err.message}\n\nPlease try again.`);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Print Styles */}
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
    <div id="id-card-front" style={{width:'646px',height:'408px'}} className="relative bg-white border-4 border-emerald-800 rounded-xl overflow-hidden shadow-2xl">
      {/* Left Dark Green Panel - Solid Professional */}
      <div className="w-52 bg-emerald-800 relative flex flex-col items-center py-4" style={{clipPath:'polygon(0 0, 100% 0, 88% 100%, 0 100%)'}}>
        {/* Punjab Logo - PROPERLY CONTAINED */}
        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center p-2 shadow-xl mb-2 border-2 border-emerald-600">
          <img 
            src={PUNJAB_LOGO} 
            alt="Punjab Logo" 
            className="w-full h-full object-contain" 
            crossOrigin="anonymous" 
            style={{padding: '4px'}}
          />
        </div>
        
        <div className="text-white text-center text-[9px] font-extrabold mb-1 px-2 leading-tight uppercase tracking-wide">
          <div>COMMUNITY HEALTH</div>
          <div>INSPECTOR (CHI)</div>
        </div>
        <div className="text-white text-[6px] mb-1 text-center px-2 leading-tight font-medium">Health & Population Department</div>
        <div className="text-white text-[7px] mb-3 text-center px-2 font-black leading-tight uppercase border-t border-b border-white/30 py-1">
          Government of Punjab
        </div>
        
        {/* Employee Photo - Professional Square */}
        <div className="w-28 h-36 bg-white rounded-md border-3 border-white mb-2 shadow-xl overflow-hidden">
          <img 
            src={employee.photo_url} 
            alt={employee.full_name} 
            onError={(e)=>{e.target.src=`https://ui-avatars.com/api/?name=${encodeURIComponent(employee.full_name)}&size=400&background=ffffff&color=047857&bold=true`;}} 
            className="w-full h-full object-cover" 
            crossOrigin="anonymous" 
          />
        </div>
        
        {/* Verified Section - CLEAR & PROFESSIONAL */}
        <div className="bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded border border-white/30">
          <div className="text-white text-[11px] font-bold text-center leading-tight">✓ VERIFIED</div>
          <div className="text-white text-[7px] font-semibold text-center leading-tight">AUTHORIZED CHI</div>
        </div>
      </div>
      
      {/* Right White Section - Clean Professional */}
      <div className="flex-1 p-5 flex flex-col bg-white">
        {/* Top Header - CHI Badge */}
        <div className="flex items-center justify-between mb-3 border-b-2 border-emerald-700 pb-2">
          <div className="flex items-center gap-2">
            <div className="bg-emerald-700 text-white w-12 h-12 rounded-full flex items-center justify-center font-black text-[16px] shadow-lg">
              CHI
            </div>
            <div>
              <div className="text-[10px] font-bold text-emerald-900 uppercase tracking-wide">Verified Inspector</div>
              <div className="text-[7px] text-gray-600">Health & Population Dept.</div>
            </div>
          </div>
          <img src={HEALTHCARE_LOGO} alt="Healthcare" className="h-12 opacity-90" crossOrigin="anonymous" />
        </div>
        
        {/* Employee Name - BOLD & CLEAR */}
        <div className="mb-3">
          <div className="text-[22px] font-black text-emerald-900 leading-none uppercase tracking-tight">{employee.full_name}</div>
          <div className="text-[11px] font-semibold text-gray-700 mt-0.5">{employee.designation}</div>
        </div>
        
        {/* Employee Details - CLEAR GRID */}
        <div className="flex-1 bg-gray-50 rounded-lg p-3 border border-gray-200 mb-3">
          <div className="grid grid-cols-2 gap-x-3 gap-y-2 text-[9px]">
            <div className="flex flex-col">
              <span className="font-bold text-emerald-800 text-[8px]">EMPLOYEE ID</span>
              <span className="font-semibold text-gray-900">{employee.employee_id||`CHI-${employee.cnic.substring(0,5)}`}</span>
            </div>
            
            <div className="flex flex-col">
              <span className="font-bold text-emerald-800 text-[8px]">CNIC NUMBER</span>
              <span className="font-semibold text-gray-900">{employee.cnic}</span>
            </div>
            
            <div className="flex flex-col">
              <span className="font-bold text-emerald-800 text-[8px]">PHONE</span>
              <span className="font-semibold text-gray-900">{employee.phone}</span>
            </div>
            
            <div className="flex flex-col">
              <span className="font-bold text-emerald-800 text-[8px]">FACILITY</span>
              <span className="font-semibold text-gray-900 text-[8px] leading-tight">{employee.uc_office}</span>
            </div>
            
            <div className="flex flex-col col-span-2">
              <span className="font-bold text-emerald-800 text-[8px]">SERVICE AREA</span>
              <span className="font-semibold text-gray-900 text-[8px]">{employee.area}, {employee.uc}, District {employee.district}</span>
            </div>
          </div>
        </div>
        
        {/* Bottom Row - Valid Until & QR */}
        <div className="flex items-end justify-between">
          <div className="flex flex-col gap-1">
            <div className="bg-red-50 border border-red-300 rounded px-2 py-1">
              <div className="text-[7px] font-bold text-red-800">VALID UNTIL</div>
              <div className="text-[10px] font-black text-red-900">31 MARCH 2027</div>
            </div>
            <div className="text-[7px] text-gray-600">
              <div className="font-semibold">UC: {employee.uc}</div>
              <div className="font-semibold">District: {employee.district}</div>
            </div>
          </div>
          
          {/* QR Code - CLEAR BORDER */}
          <div className="text-center bg-white p-2 rounded-lg shadow-lg border-3 border-emerald-800">
            <img src={qrCode} alt="QR" className="w-20 h-20" crossOrigin="anonymous" />
            <div className="bg-emerald-800 text-white text-[8px] font-bold px-2 py-1 rounded-sm mt-1 uppercase tracking-wide">
              SCAN VERIFY
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer Bar - CLEAR TEXT */}
      <div className="absolute bottom-0 left-0 right-0 bg-emerald-900 text-white text-[11px] font-black text-center py-2 tracking-wider uppercase">
        Community Health Inspector Program • Govt of Punjab
      </div>
    </div>
  </div>
);

const IDCardBack = ({ employee }) => (
  <div>
    <h3 className="text-lg font-bold text-gray-700 mb-4">BACK SIDE</h3>
    <div id="id-card-back" style={{width:'646px',height:'408px'}} className="relative bg-white border-4 border-emerald-800 rounded-xl overflow-hidden shadow-2xl">
      {/* Header - CLEAR */}
      <div className="bg-emerald-900 text-white text-center py-3 border-b-4 border-emerald-600">
        <div className="text-[13px] font-black tracking-widest uppercase">Community Health Inspector</div>
        <div className="text-[8px] font-semibold mt-0.5">Health & Population Department • Government of Punjab</div>
      </div>
      
      {/* Main Content */}
      <div className="p-4 relative" style={{height:'calc(408px - 88px)'}}>
        {/* Background Watermark - Subtle */}
        <div className="absolute inset-0 flex items-center justify-center opacity-3 pointer-events-none">
          <img src={GOVT_STAMP} alt="Watermark" className="h-48 w-48 grayscale" crossOrigin="anonymous" />
        </div>
        
        <div className="relative z-10 grid grid-cols-2 gap-4 h-full">
          {/* Left Column */}
          <div className="space-y-3">
            {/* Mission */}
            <div className="bg-gradient-to-br from-emerald-50 to-white p-3 rounded-lg border-2 border-emerald-200 shadow-md">
              <div className="bg-gradient-to-r from-emerald-800 to-emerald-700 text-white text-[11px] font-bold px-2 py-1 rounded mb-2 shadow">
                🎯 OUR MISSION
              </div>
              <p className="text-[10px] text-gray-800 leading-relaxed font-medium">
                To strengthen preventive healthcare through health awareness, early detection, and doorstep support for better community well-being.
              </p>
            </div>
            
            {/* Key Focus Areas */}
            <div className="bg-gradient-to-br from-emerald-50 to-white p-3 rounded-lg border-2 border-emerald-200 shadow-md flex-1">
              <div className="bg-gradient-to-r from-emerald-800 to-emerald-700 text-white text-[11px] font-bold px-2 py-1 rounded mb-2 shadow">
                🔑 KEY FOCUS AREAS
              </div>
              <div className="grid grid-cols-3 gap-2 text-center text-[8px]">
                <div className="bg-white p-1.5 rounded border border-emerald-100 shadow-sm">
                  <div className="text-[20px] mb-1">🤝</div>
                  <div className="font-bold text-emerald-900 leading-tight">COMMUNITY HEALTH</div>
                </div>
                <div className="bg-white p-1.5 rounded border border-emerald-100 shadow-sm">
                  <div className="text-[20px] mb-1">👶</div>
                  <div className="font-bold text-emerald-900 leading-tight">MATERNAL & CHILD</div>
                </div>
                <div className="bg-white p-1.5 rounded border border-emerald-100 shadow-sm">
                  <div className="text-[20px] mb-1">💡</div>
                  <div className="font-bold text-emerald-900 leading-tight">HEALTH AWARENESS</div>
                </div>
                <div className="bg-white p-1.5 rounded border border-emerald-100 shadow-sm">
                  <div className="text-[20px] mb-1">💻</div>
                  <div className="font-bold text-emerald-900 leading-tight">DIGITAL PROFILING</div>
                </div>
                <div className="bg-white p-1.5 rounded border border-emerald-100 shadow-sm">
                  <div className="text-[20px] mb-1">🛡️</div>
                  <div className="font-bold text-emerald-900 leading-tight">DISEASE PREVENTION</div>
                </div>
                <div className="bg-white p-1.5 rounded border border-emerald-100 shadow-sm">
                  <div className="text-[20px] mb-1">➡️</div>
                  <div className="font-bold text-emerald-900 leading-tight">REFERRAL SERVICES</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Column */}
          <div className="space-y-3 flex flex-col">
            {/* Assigned Office - CLEAR */}
            <div className="bg-blue-50 p-3 rounded-lg border-2 border-blue-300 shadow-md">
              <div className="flex items-center gap-2 bg-blue-800 text-white text-[11px] font-bold px-2 py-1.5 rounded mb-2">
                <span className="text-[16px]">🏢</span>
                <span className="uppercase tracking-wide">Assigned Office</span>
              </div>
              <div className="text-center bg-white p-3 rounded-md border border-blue-200">
                <div className="text-[28px] mb-2">🏛️</div>
                <div className="text-[13px] font-black text-blue-900 leading-tight">{employee.uc_office}</div>
                <div className="text-[10px] text-gray-700 font-semibold mt-1">{employee.uc}</div>
                <div className="text-[9px] text-gray-600 font-medium">District {employee.district}</div>
              </div>
            </div>
            
            {/* Deputy Signature - PROPER SIZE & CLEAR */}
            <div className="bg-gradient-to-br from-gray-50 to-white p-4 rounded-lg border-2 border-gray-300 shadow-md flex flex-col items-center justify-center flex-1">
              <div className="flex items-center gap-2 bg-gray-700 text-white text-[10px] font-bold px-3 py-1.5 rounded mb-3">
                <span className="text-[14px]">✍️</span>
                <span className="uppercase tracking-wide">Authorized By</span>
              </div>
              {/* Deputy Signature - PROPER SIZE */}
              <div className="bg-white p-3 rounded-lg border-2 border-gray-400 shadow-inner mb-2 flex items-center justify-center" style={{width:'160px', height:'60px'}}>
                <img 
                  src={DEPUTY_SIGNATURE} 
                  alt="Deputy Signature" 
                  className="max-w-full max-h-full object-contain" 
                  crossOrigin="anonymous" 
                />
              </div>
              <div className="text-[10px] font-black text-gray-900 text-center leading-tight uppercase">
                Deputy District Health Officer
              </div>
              <div className="text-[8px] text-gray-600 text-center font-semibold">District Health Authority, Lahore</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer - CLEAR */}
      <div className="absolute bottom-0 left-0 right-0 bg-emerald-900 text-white text-[11px] font-black text-center py-2 flex items-center justify-center gap-2 border-t-4 border-emerald-600 tracking-wider uppercase">
        <span>⚕️</span>
        <span>Serving Communities • Improving Health • Better Future</span>
        <span className="text-[16px]">🇵🇰</span>
      </div>
    </div>
  </div>
);

export default IDCardGenerator;
