import { motion } from "framer-motion";
import { Mail, Lock, UserPlus, UserCircle } from "lucide-react";
import { Link } from "react-router-dom";

function Register() {
  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center px-6 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card max-w-md w-full"
      >
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold mb-2">Create Account</h1>
          <p className="opacity-60 text-sm">Join the EcoTrack community today.</p>
        </div>

        <form className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold opacity-80 flex items-center gap-2">
              <UserCircle size={16} /> Full Name
            </label>
            <input 
              type="text" 
              placeholder="John Doe" 
              className="form-input w-full"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold opacity-80 flex items-center gap-2">
              <Mail size={16} /> Email Address
            </label>
            <input 
              type="email" 
              placeholder="name@example.com" 
              className="form-input w-full"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold opacity-80 flex items-center gap-2">
              <Lock size={16} /> Password
            </label>
            <input 
              type="password" 
              placeholder="••••••••" 
              className="form-input w-full"
            />
          </div>

          <button type="submit" className="btn-primary w-full py-3 flex items-center justify-center gap-2 font-bold">
            <UserPlus size={20} />
            Sign Up
          </button>
        </form>

        <div className="mt-8 text-center text-sm">
          <span className="opacity-60">Already have an account? </span>
          <Link to="/login" className="text-primary font-bold hover:underline">Log in</Link>
        </div>
      </motion.div>

      <style>{`
        .form-input {
          background: rgba(255, 255, 255, 0.5);
          border: 1px solid var(--border);
          padding: 0.75rem 1rem;
          border-radius: var(--radius-md);
          outline: none;
          transition: all var(--transition-fast);
        }
        .form-input:focus {
          border-color: var(--primary);
          box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.1);
          background: white;
        }
        .btn-primary {
          background: linear-gradient(135deg, var(--primary), var(--primary-hover));
          color: white;
          border-radius: var(--radius-md);
          transition: all var(--transition-normal);
        }
        .btn-primary:hover {
          filter: brightness(1.1);
          transform: translateY(-1px);
          box-shadow: var(--shadow-lg);
        }
      `}</style>
    </div>
  );
}

export default Register;