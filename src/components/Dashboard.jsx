import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  LayoutDashboard, 
  Search, 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  Trash2,
  TrendingUp
} from "lucide-react";

const Dashboard = ({ searchHistory, onViewScan, onClearHistory }) => {
  const [stats, setStats] = useState({
    totalScans: 0,
    breachesFound: 0,
    safeCount: 0
  });

  useEffect(() => {
    // Calculate stats from search history
    const totalScans = searchHistory.length;
    const breachesFound = searchHistory.filter(item => item.breachCount > 0).length;
    const safeCount = searchHistory.filter(item => item.breachCount === 0).length;
    
    setStats({ totalScans, breachesFound, safeCount });
  }, [searchHistory]);

  const getRiskColor = (breachCount) => {
    if (breachCount === 0) return "text-success-500";
    if (breachCount <= 2) return "text-warning-500";
    return "text-error-500";
  };

  const getRiskIcon = (breachCount) => {
    if (breachCount === 0) return <CheckCircle className="w-4 h-4 text-success-500" />;
    return <AlertTriangle className={`w-4 h-4 ${getRiskColor(breachCount)}`} />;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-6 pt-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-slate-400">Your identity exposure overview</p>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card p-4 text-center"
        >
          <div className="w-10 h-10 bg-primary-500/20 rounded-xl flex items-center justify-center mx-auto mb-3">
            <Search className="w-5 h-5 text-primary-400" />
          </div>
          <p className="text-2xl font-bold text-white">{stats.totalScans}</p>
          <p className="text-xs text-slate-400 mt-1">Total Scans</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card p-4 text-center"
        >
          <div className="w-10 h-10 bg-error-500/20 rounded-xl flex items-center justify-center mx-auto mb-3">
            <AlertTriangle className="w-5 h-5 text-error-500" />
          </div>
          <p className="text-2xl font-bold text-error-500">{stats.breachesFound}</p>
          <p className="text-xs text-slate-400 mt-1">Breaches Found</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card p-4 text-center"
        >
          <div className="w-10 h-10 bg-success-500/20 rounded-xl flex items-center justify-center mx-auto mb-3">
            <Shield className="w-5 h-5 text-success-500" />
          </div>
          <p className="text-2xl font-bold text-success-500">{stats.safeCount}</p>
          <p className="text-xs text-slate-400 mt-1">Safe Results</p>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="card p-5"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary-400" />
            <h2 className="text-lg font-semibold text-white">Recent Scans</h2>
          </div>
          {searchHistory.length > 0 && (
            <button
              onClick={onClearHistory}
              className="text-xs text-slate-400 hover:text-error-500 flex items-center gap-1 transition-colors"
            >
              <Trash2 className="w-3 h-3" />
              Clear All
            </button>
          )}
        </div>

        {searchHistory.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-slate-800/50 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-8 h-8 text-slate-600" />
            </div>
            <p className="text-slate-400 text-sm">No scans yet</p>
            <p className="text-slate-500 text-xs mt-1">Start scanning to see your history here</p>
          </div>
        ) : (
          <div className="space-y-3">
            {searchHistory.slice().reverse().map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => onViewScan(item)}
                className="flex items-center justify-between p-3 bg-slate-800/30 rounded-xl cursor-pointer hover:bg-slate-800/50 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  {getRiskIcon(item.breachCount)}
                  <div>
                    <p className="text-white font-medium text-sm">{item.target}</p>
                    <p className="text-slate-500 text-xs">{formatDate(item.date)}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-semibold ${getRiskColor(item.breachCount)}`}>
                    {item.breachCount === 0 ? 'No Breaches' : `${item.breachCount} Breaches`}
                  </p>
                  <p className="text-slate-500 text-xs group-hover:text-slate-400 transition-colors">
                    View Details →
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>

      {/* Security Tips */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="card p-5 bg-gradient-to-br from-primary-500/10 to-secondary-500/10 border-primary-500/20"
      >
        <div className="flex items-center gap-2 mb-3">
          <Shield className="w-5 h-5 text-primary-400" />
          <h2 className="text-lg font-semibold text-white">Security Tip</h2>
        </div>
        <p className="text-slate-300 text-sm">
          Use unique, complex passwords for each account and enable two-factor authentication whenever possible to maximize your security.
        </p>
      </motion.div>
    </div>
  );
};

export default Dashboard;

