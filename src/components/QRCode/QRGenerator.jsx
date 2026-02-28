import { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { QrCode, RefreshCw, ShieldCheck } from 'lucide-react';

const QRGenerator = ({ userId }) => {
  const [qrData, setQrData] = useState(null);
  const [timeLeft, setTimeLeft] = useState(60);

  useEffect(() => {
    generateQR();

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          generateQR();
          return 60;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [userId]);

  const generateQR = () => {
    const data = {
      userId: userId,
      timestamp: Date.now(),
      token: Math.random().toString(36).substring(2, 15),
    };
    setQrData(data);
  };

  return (
    <div className="glass-dark rounded-2xl p-6 overflow-hidden relative group">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl group-hover:bg-emerald-500/20 transition-colors duration-500"></div>

      <div className="flex items-center justify-between mb-6 relative z-10">
        <div>
          <h2 className="text-xl font-heading font-bold text-white flex items-center gap-2">
            <ShieldCheck size={20} className="text-emerald-400" />
            Digital Pass
          </h2>
          <p className="text-xs text-slate-400 mt-1">Scan for attendance access</p>
        </div>
        <button
          onClick={() => { generateQR(); setTimeLeft(60); }}
          className="flex items-center justify-center p-2.5 bg-slate-800 text-slate-300 rounded-xl hover:bg-slate-700 hover:text-white transition-colors border border-slate-700/50"
          title="Refresh QR Code"
        >
          <RefreshCw size={18} className={timeLeft === 60 ? 'animate-spin-once' : ''} />
        </button>
      </div>

      <div className="flex flex-col items-center relative z-10">
        {/* Dynamic Border Container */}
        <div className="relative p-1 rounded-3xl bg-gradient-to-br from-emerald-500/40 via-slate-700 to-cyan-500/40 shadow-xl shadow-emerald-900/20">
          <div className="bg-white p-5 rounded-2xl">
            {qrData && (
              <QRCodeSVG
                value={JSON.stringify(qrData)}
                size={220}
                level="H"
                includeMargin={false}
                fgColor="#0f172a"
              />
            )}
          </div>
        </div>

        <div className="flex items-center gap-3 mt-6 bg-slate-900/80 border border-slate-800 px-4 py-2 rounded-full">
          <div className="relative flex items-center justify-center w-3 h-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </div>
          <span className="text-sm font-medium text-slate-300">
            Valid for <span className="text-emerald-400 font-bold font-mono text-base ml-1">{timeLeft}s</span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default QRGenerator;
