import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield } from "lucide-react";

// Components
import SplashScreen from "./components/SplashScreen";
import LoginScreen from "./components/LoginScreen";
import RegistrationScreen from "./components/RegistrationScreen";
import Scanner from "./components/Scanner";
import Results from "./components/Results";
import PasswordAnalyzer from "./components/PasswordAnalyzer";
import Dashboard from "./components/Dashboard";
import BottomNavigation from "./components/BottomNavigation";
import { generateBreachReport } from "./utils/simulationEngine";

function App() {
  const [appState, setAppState] = useState("splash"); // splash, auth, main
  const [authView, setAuthView] = useState("login"); // login, register
  const [currentView, setCurrentView] = useState("dashboard");
  const [scanResult, setScanResult] = useState(null);
  const [reportData, setReportData] = useState(null);
  
  // Search history with localStorage persistence
  const [searchHistory, setSearchHistory] = useState(() => {
    const saved = localStorage.getItem('identix_search_history');
    return saved ? JSON.parse(saved) : [];
  });

  // Save search history to localStorage
  useEffect(() => {
    localStorage.setItem('identix_search_history', JSON.stringify(searchHistory));
  }, [searchHistory]);

  // Handle splash screen completion
  const handleSplashComplete = () => {
    setAppState("auth");
  };

  // Handle login
  const handleLogin = () => {
    setAppState("main");
    setCurrentView("dashboard");
  };

  // Handle register
  const handleRegister = () => {
    setAppState("main");
    setCurrentView("dashboard");
  };

  // Navigation
  const handleNavigate = (view) => {
    setCurrentView(view);
  };

  // Add to search history
  const addToSearchHistory = (target, reportData) => {
    const newEntry = {
      id: Date.now(),
      target: target,
      date: new Date().toISOString(),
      breachCount: reportData?.breaches?.length || 0,
      riskLevel: reportData?.riskLevel || 'unknown',
      data: reportData
    };
    setSearchHistory(prev => [newEntry, ...prev]);
  };

  // Clear search history
  const clearSearchHistory = () => {
    setSearchHistory([]);
  };

  // View previous scan from history
  const handleViewScan = (scanItem) => {
    setScanResult(scanItem.target);
    setReportData(scanItem.data);
    setCurrentView("results");
  };

  // Scan functions
  const handleScanComplete = (target) => {
    const data = generateBreachReport(target);
    setScanResult(target);
    setReportData(data);
    addToSearchHistory(target, data);
    setCurrentView("results");
  };

  const handleReset = () => {
    setScanResult(null);
    setReportData(null);
    setCurrentView("dashboard");
  };

  // Render auth screens
  const renderAuthScreen = () => {
    if (authView === "login") {
      return (
        <LoginScreen
          onLogin={handleLogin}
          onNavigateToRegister={() => setAuthView("register")}
        />
      );
    }
    return (
      <RegistrationScreen
        onRegister={handleRegister}
        onNavigateToLogin={() => setAuthView("login")}
      />
    );
  };

  // Render main content
  const renderMainContent = () => {
    switch (currentView) {
      case "dashboard":
        return (
          <Dashboard 
            searchHistory={searchHistory}
            onViewScan={handleViewScan}
            onClearHistory={clearSearchHistory}
          />
        );
      
      case "scanner":
        return (
          <div className="space-y-6 pt-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <h1 className="text-3xl font-bold text-white mb-2">Identity Scanner</h1>
              <p className="text-slate-400">Analyze your digital footprint for exposures</p>
            </motion.div>
            <Scanner 
              onScanComplete={handleScanComplete}
              onNavigateToResults={() => setCurrentView("results")}
            />
          </div>
        );
      
      case "results":
        return (
          <div className="pt-6">
            <Results
              target={scanResult}
              reportData={reportData}
              onViewDetails={() => setCurrentView("detailed")}
              onReset={handleReset}
            />
          </div>
        );
      
      case "detailed":
        return (
          <div className="pt-6">
            <motion.button
              onClick={() => setCurrentView("results")}
              className="mb-4 text-slate-400 hover:text-white flex items-center gap-2 text-sm font-medium transition-colors"
            >
              ← Back to Summary
            </motion.button>
            <div className="card text-center p-8">
              <Shield className="w-16 h-16 text-primary-400 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-white mb-2">Detailed Report</h2>
              <p className="text-slate-400 mb-4">
                Full analysis for: {scanResult}
              </p>
              <div className="text-slate-500 text-sm text-left">
                {reportData?.breaches?.map((breach, i) => (
                  <div key={i} className="p-3 bg-slate-800/30 rounded-lg mb-2">
                    <p className="text-white font-medium">{breach.name}</p>
                    <p className="text-slate-400 text-xs">{breach.date}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      
      case "password":
        return (
          <div className="space-y-6 pt-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <h1 className="text-3xl font-bold text-white mb-2">Password Audit</h1>
              <p className="text-slate-400">Evaluate your password strength</p>
            </motion.div>
            <PasswordAnalyzer />
          </div>
        );
      
      default:
        return (
          <div className="space-y-6 pt-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <h1 className="text-3xl font-bold text-white mb-2">Identity Scanner</h1>
              <p className="text-slate-400">Analyze your digital footprint for exposures</p>
            </motion.div>
            <Scanner 
              onScanComplete={handleScanComplete}
              onNavigateToResults={() => setCurrentView("results")}
            />
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-brand-deep text-white font-sans">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-secondary-500/5 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-accent-500/3 rounded-full blur-[100px]" />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      {/* Main Content */}
      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {appState === "splash" && (
            <SplashScreen key="splash" onComplete={handleSplashComplete} />
          )}

          {appState === "auth" && (
            <motion.div
              key="auth"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              {renderAuthScreen()}
            </motion.div>
          )}

          {appState === "main" && (
            <motion.div
              key="main"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="min-h-screen pb-20 md:pb-0"
            >
              {/* Header - Desktop */}
              <header className="hidden md:flex items-center justify-between px-6 py-4 border-b border-brand-border/50 backdrop-blur-sm sticky top-0 z-40 bg-brand-deep/80">
                <div 
                  className="flex items-center gap-3 cursor-pointer"
                  onClick={() => setCurrentView("dashboard")}
                >
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl blur-md opacity-50" />
                    <div className="relative bg-gradient-to-br from-primary-500 to-secondary-500 p-2 rounded-xl">
                      <Shield className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <span className="text-xl font-bold text-white">IDENTIX</span>
                </div>

                {/* Desktop Nav */}
                <nav className="flex gap-1 bg-brand-card/50 backdrop-blur-sm p-1.5 rounded-xl border border-brand-border">
                  {[
                    { id: 'dashboard', label: 'Dashboard' },
                    { id: 'scanner', label: 'Scanner' },
                    { id: 'password', label: 'Password' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleNavigate(item.id)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        currentView === item.id
                          ? 'bg-primary-500/20 text-primary-400 border border-primary-500/30'
                          : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </nav>

                {/* Status */}
                <div className="flex items-center gap-2 text-xs font-medium text-success-500 bg-success-500/10 px-3 py-1.5 rounded-full border border-success-500/20">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success-500 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-success-500"></span>
                  </span>
                  System Operational
                </div>
              </header>

              {/* Main Content Area */}
              <main className="container mx-auto px-4 py-6 max-w-6xl">
                {renderMainContent()}
              </main>

              {/* Mobile Bottom Navigation */}
              <BottomNavigation 
                currentView={currentView} 
                onNavigate={handleNavigate} 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default App;

