import { useState, useEffect } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { QrCode, Camera, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';
import { attendanceAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const TrainerScan = () => {
    const { user } = useAuth();
    const [scanning, setScanning] = useState(false);
    const [scanResult, setScanResult] = useState(null);

    useEffect(() => {
        let html5QrcodeScanner;

        if (scanning) {
            // Small timeout to ensure the #reader div is mounted
            setTimeout(() => {
                html5QrcodeScanner = new Html5QrcodeScanner(
                    "reader",
                    { fps: 10, qrbox: { width: 250, height: 250 }, aspectRatio: 1.0 },
          /* verbose= */ false
                );

                html5QrcodeScanner.render(onScanSuccess, onScanFailure);
            }, 100);
        }

        return () => {
            if (html5QrcodeScanner) {
                html5QrcodeScanner.clear().catch(error => {
                    console.error("Failed to clear html5QrcodeScanner", error);
                });
            }
        };
    }, [scanning]);

    const onScanSuccess = async (decodedText, decodedResult) => {
        // Prevent multiple reads
        setScanning(false);

        try {
            const qrData = JSON.parse(decodedText);

            if (!qrData.userId || !qrData.timestamp || !qrData.token) {
                throw new Error('Invalid QR Data Format');
            }

            // Check for QR expiration (approx 2 minutes for buffer, though UI shows 60s)
            const now = Date.now();
            if (now - qrData.timestamp > 120000) {
                setScanResult({
                    success: false,
                    message: 'QR Code Expired. Ask client to refresh.',
                    time: new Date().toLocaleTimeString()
                });
                return;
            }

            // Hit Backend API
            try {
                await attendanceAPI.markAttendance({
                    clientId: qrData.userId,
                    trainerId: user.id,
                    qrToken: qrData.token,
                    timestamp: qrData.timestamp
                });

                setScanResult({
                    success: true,
                    message: 'Access Granted: Attendance Marked',
                    user: `Client ID: ${qrData.userId}`,
                    time: new Date().toLocaleTimeString()
                });

            } catch (apiError) {
                setScanResult({
                    success: false,
                    message: apiError.response?.data?.error || apiError.response?.data?.message || 'Access Denied: Not an active member',
                    time: new Date().toLocaleTimeString()
                });
            }

        } catch (e) {
            setScanResult({
                success: false,
                message: 'Invalid QR Code Format or Unrecognized Code',
                time: new Date().toLocaleTimeString()
            });
        }
    };

    const onScanFailure = (error) => {
        // Ignored, continuous scanning
    };

    const startScanner = () => {
        setScanResult(null);
        setScanning(true);
    };

    return (
        <div className="space-y-8 animate-fade-in pb-12 max-w-4xl mx-auto">
            <div>
                <h1 className="text-4xl font-heading font-bold text-white tracking-tight">Access Control</h1>
                <p className="text-slate-400 mt-2 text-sm">
                    Scan client QR codes to verify membership status and log gym entry.
                </p>
            </div>

            <div className="glass-dark rounded-3xl border border-slate-700/50 p-6 md:p-12 flex flex-col items-center justify-center min-h-[500px] relative overflow-hidden">
                {/* Decorative Background Elements */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

                <div className="relative z-10 flex flex-col items-center text-center w-full max-w-lg">

                    {/* Scanner Viewport / Status Viewport */}
                    <div className={`w-full max-w-sm aspect-square rounded-3xl border-4 flex flex-col items-center justify-center relative overflow-hidden transition-all duration-500 shadow-2xl ${scanning ? 'border-cyan-500 shadow-cyan-500/20 bg-slate-900/80' :
                            scanResult?.success ? 'border-emerald-500 shadow-emerald-500/20 bg-emerald-500/5' :
                                scanResult && !scanResult.success ? 'border-red-500 shadow-red-500/20 bg-red-500/5' :
                                    'border-slate-700 bg-slate-800/50'
                        }`}>

                        {/* The actual HTML5 QR reader DOM target */}
                        {scanning && (
                            <div id="reader" className="w-full h-full object-cover"></div>
                        )}

                        {!scanning && scanResult?.success && (
                            <CheckCircle2 className="w-20 h-20 text-emerald-500 animate-bounce-short" />
                        )}

                        {!scanning && scanResult && !scanResult.success && (
                            <AlertCircle className="w-20 h-20 text-red-500 animate-shake" />
                        )}

                        {!scanning && !scanResult && (
                            <QrCode className="w-24 h-24 text-slate-600" />
                        )}
                    </div>

                    <div className="mt-8 h-24 w-full px-4">
                        {scanning ? (
                            <div className="space-y-2">
                                <p className="text-xl font-bold text-cyan-400 animate-pulse">Camera Active...</p>
                                <p className="text-sm text-slate-500">Position QR code within the frame</p>
                            </div>
                        ) : scanResult ? (
                            <div className="space-y-2 animate-fade-in text-center p-4 rounded-xl bg-slate-900/50 border border-slate-800 shadow-inner">
                                <p className={`text-xl font-bold ${scanResult.success ? 'text-emerald-400' : 'text-red-400'}`}>
                                    {scanResult.message}
                                </p>
                                {scanResult.user && <p className="text-white font-medium">{scanResult.user}</p>}
                                <p className="text-xs font-mono text-slate-500 mt-1">{scanResult.time}</p>
                            </div>
                        ) : (
                            <div className="space-y-2">
                                <p className="text-xl font-bold text-white">Ready to Scan</p>
                                <p className="text-sm text-slate-500">Ensure the client's pass is visible</p>
                            </div>
                        )}
                    </div>

                    <button
                        onClick={() => scanning ? setScanning(false) : startScanner()}
                        className={`mt-4 px-8 py-4 rounded-xl font-bold tracking-wide flex items-center justify-center gap-3 transition-all w-full sm:w-auto ${scanning
                                ? 'bg-red-500/20 text-red-400 border border-red-500/50 hover:bg-red-500/30'
                                : 'bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:-translate-y-1'
                            }`}
                    >
                        {scanning ? (
                            <span>Cancel Scan</span>
                        ) : scanResult ? (
                            <>
                                <RefreshCw size={20} />
                                <span>Scan Another</span>
                            </>
                        ) : (
                            <>
                                <Camera size={20} />
                                <span>Activate Camera</span>
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TrainerScan;
