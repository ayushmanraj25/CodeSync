import { Link } from "react-router-dom";
import { Leaf, LayoutGrid, Send, User } from "lucide-react";

function Navbar() {
  return (
    <nav className="navbar-glass sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        
        {/* LEFT SIDE: Brand */}
        <Link to="/" className="flex items-center space-x-2 group">
          <Leaf className="text-[#10b981] w-8 h-8" />
          <span className="text-2xl font-bold text-gradient">EcoTrack</span>
        </Link>

        {/* RIGHT SIDE: Navigation Links */}
        <div className="flex items-center space-x-10">
          
          <Link to="/" className="nav-link">
            Home
          </Link>
          
          <Link to="/dashboard" className="nav-link flex items-center gap-2">
            <LayoutGrid size={20} className="text-[#4b5563]" />
            <span>Dashboard</span>
          </Link>
          
          <Link to="/report" className="nav-link flex items-center gap-2">
            <Send size={20} className="text-[#4b5563]" />
            <span>Report</span>
          </Link>
          
          <Link to="/login" className="btn-login flex items-center gap-2">
            <User size={18} />
            <span>Login</span>
          </Link>
        </div>
      </div>

      <style jsx>{`
        .navbar-glass {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(229, 231, 235, 0.6);
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
        }

        .text-gradient {
          background: linear-gradient(to right, #10b981, #2563eb);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          font-family: 'Inter', sans-serif;
        }

        .nav-link {
          font-weight: 500;
          color: #4b5563;
          font-size: 1.05rem;
          text-decoration: none;
          transition: all 0.2s ease;
        }

        .nav-link:hover {
          color: #10b981;
        }

        .btn-login {
          background: #10b981;
          color: white;
          padding: 0.75rem 2rem;
          border-radius: 9999px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(16, 185, 129, 0.25);
        }

        .btn-login:hover {
          background: #059669;
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(16, 185, 129, 0.35);
        }

        /* Extra spacing fix */
        .space-x-10 > * + * {
          margin-left: 2.5rem;
        }
      `}</style>
    </nav>
  );
}

export default Navbar;