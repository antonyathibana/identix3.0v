import { motion } from "framer-motion";
import { 
  LayoutDashboard,
  Search, 
  Key
} from "lucide-react";

const BottomNavigation = ({ currentView, onNavigate }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'scanner', label: 'Scan', icon: Search },
    { id: 'password', label: 'Password', icon: Key },
  ];

  return (
    <div className="bottom-nav md:hidden safe-area-bottom">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = currentView === item.id;

        return (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`bottom-nav-item ${isActive ? 'text-primary-400' : ''}`}
          >
            <div className="relative">
              {isActive && (
                <motion.div
                  layoutId="navIndicator"
                  className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full"
                  initial={false}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
              <Icon 
                className={`w-5 h-5 ${isActive ? 'text-primary-400' : 'text-slate-400'}`} 
                strokeWidth={isActive ? 2.5 : 2}
              />
            </div>
            <span className={`text-xs font-medium ${isActive ? 'text-primary-400' : 'text-slate-400'}`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default BottomNavigation;

