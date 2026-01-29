import { BrowserRouter, Routes, Route, Link, Outlet } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import ProposalsPage from './pages/ProposalsPage';
import { useWallet } from './hooks/useWallet';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/app" element={<AppLayout />}>
                    <Route path="proposals" element={<ProposalsPage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

function AppLayout() {
    const { address, connect, disconnect, isConnecting } = useWallet();

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white">
            {/* Header */}
            <header className="sticky top-0 bg-slate-950/50 backdrop-blur-xl border-b border-white/10 z-50">
                <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                    <Link to="/" className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-xl">Z</span>
                        </div>
                        <span className="text-xl font-bold">zVote</span>
                    </Link>

                    <nav className="flex items-center gap-6">
                        <Link to="/app/proposals" className="text-sm font-medium hover:text-blue-400 transition-colors">
                            Proposals
                        </Link>

                        {address ? (
                            <button
                                onClick={disconnect}
                                className="px-4 py-2 bg-green-600/20 border border-green-500/50 rounded-lg font-medium text-sm"
                            >
                                {address.slice(0, 8)}...{address.slice(-6)}
                            </button>
                        ) : (
                            <button
                                onClick={connect}
                                disabled={isConnecting}
                                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg font-semibold disabled:opacity-50"
                            >
                                {isConnecting ? 'Connecting...' : 'Connect Wallet'}
                            </button>
                        )}
                    </nav>
                </div>
            </header>

            {/* Page Content */}
            <main>
                <Outlet />
            </main>
        </div>
    );
}

export default App;
