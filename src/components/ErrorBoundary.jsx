import React from 'react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null, errorInfo: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error("Uncaught error:", error, errorInfo);
        this.setState({ errorInfo });
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-8 text-slate-300">
                    <div className="bg-slate-900 border border-red-500/50 p-8 rounded-2xl max-w-2xl w-full">
                        <h1 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                            <span className="text-red-500">⚠️</span> Component Crash
                        </h1>
                        <p className="text-slate-400 mb-6">The application encountered an unexpected React rendering error.</p>

                        <div className="bg-slate-950 rounded-xl p-4 overflow-auto border border-slate-800">
                            <p className="font-mono text-red-400 text-sm">{this.state.error && this.state.error.toString()}</p>
                            <pre className="font-mono text-xs mt-4 text-slate-500 whitespace-pre-wrap">
                                {this.state.errorInfo?.componentStack}
                            </pre>
                        </div>

                        <button
                            onClick={() => window.location.href = '/'}
                            className="mt-6 px-6 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors border border-slate-700"
                        >
                            Return Home
                        </button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
