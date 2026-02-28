import { useState } from 'react';
import { QrCode, Camera, X, CheckCircle, AlertCircle } from 'lucide-react';

const QRScanner = ({ onScan }) => {
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleScan = (data) => {
    if (data) {
      try {
        const parsed = JSON.parse(data);
        setResult(parsed);
        setScanning(false);
        onScan(parsed);
      } catch (e) {
        setError('Invalid QR code format');
      }
    }
  };

  const handleError = (err) => {
    console.error('QR Scanner error:', err);
    setError('Camera access denied or not available');
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-slate-900">Scan Client QR</h2>
        <button
          onClick={() => setScanning(!scanning)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
            scanning
              ? 'bg-red-100 text-red-600 hover:bg-red-200'
              : 'bg-emerald-100 text-emerald-600 hover:bg-emerald-200'
          }`}
        >
          {scanning ? (
            <>
              <X size={18} />
              Stop Scanning
            </>
          ) : (
            <>
              <Camera size={18} />
              Start Scanning
            </>
          )}
        </button>
      </div>

      {scanning && (
        <div className="mb-6">
          <div className="relative aspect-square max-w-md mx-auto bg-slate-900 rounded-xl overflow-hidden">
            {/* Note: In a real app, use react-qr-reader here */}
            {/* <QrReader onResult={handleScan} /> */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white">
                <Camera className="w-16 h-16 mx-auto mb-4 animate-pulse" />
                <p className="text-lg font-medium">Opening camera...</p>
                <p className="text-sm text-slate-400 mt-2">Point camera at client's QR code</p>
              </div>
            </div>
            <div className="absolute inset-0 border-4 border-emerald-500/50 rounded-xl animate-pulse"></div>
          </div>
          <p className="text-center text-sm text-slate-500 mt-4">
            Position the QR code within the frame
          </p>
        </div>
      )}

      {!scanning && !result && (
        <div className="text-center py-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-slate-100 rounded-full mb-4">
            <QrCode className="w-10 h-10 text-slate-400" />
          </div>
          <h3 className="text-lg font-medium text-slate-900 mb-2">Ready to Scan</h3>
          <p className="text-slate-500 max-w-sm mx-auto">
            Click "Start Scanning" to activate your camera and scan a client's QR code
          </p>
        </div>
      )}

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-red-500" />
          <span className="text-red-600">{error}</span>
        </div>
      )}

      {result && !scanning && (
        <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
          <div className="flex items-center gap-3 mb-3">
            <CheckCircle className="w-5 h-5 text-emerald-500" />
            <span className="font-medium text-emerald-700">QR Code Scanned Successfully</span>
          </div>
          <pre className="text-sm text-emerald-600 bg-white p-3 rounded-lg overflow-x-auto">
            {JSON.stringify(result, null, 2)}
          </pre>
          <button
            onClick={() => setResult(null)}
            className="mt-4 text-sm text-emerald-600 hover:text-emerald-700 underline"
          >
            Scan another code
          </button>
        </div>
      )}
    </div>
  );
};

export default QRScanner;
