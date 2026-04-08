import { motion } from "framer-motion";
import { Send, MapPin, Trash2, Camera, Info } from "lucide-react";

function ReportWaste() {
  return (
    <div className="container py-12 flex justify-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass-card max-w-2xl w-full"
      >
        <div className="flex items-center gap-4 mb-8">
          <div className="bg-primary/10 p-3 rounded-2xl">
            <Trash2 className="text-primary" size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-bold">New Report</h1>
            <p className="opacity-60">Report waste accumulation in your area for local collection.</p>
          </div>
        </div>

        <form className="space-y-8">
          {/* Location Field */}
          <div className="space-y-3">
            <label className="text-sm font-bold flex items-center gap-2">
              <MapPin size={18} className="text-primary" /> Location Details
            </label>
            <input 
              type="text" 
              placeholder="Ex: 5th Avenue, South crossing..." 
              className="glass-input w-full"
            />
            <p className="text-xs opacity-50 flex items-center gap-1">
              <Info size={12} /> Pinpoint the exact location for faster response.
            </p>
          </div>

          {/* Waste Type Grid */}
          <div className="space-y-3">
            <label className="text-sm font-bold flex items-center gap-2">
              <Trash2 size={18} className="text-primary" /> Type of Waste
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {['Plastic', 'Organic', 'Paper', 'Other'].map((type) => (
                <label key={type} className="waste-type-btn">
                  <input type="radio" name="wasteType" className="hidden" />
                  <span>{type}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Image Upload Placeholder */}
          <div className="space-y-3">
            <label className="text-sm font-bold flex items-center gap-2">
              <Camera size={18} className="text-primary" /> Attach Photo
            </label>
            <div className="upload-zone">
              <div className="flex flex-col items-center gap-2 py-8">
                <Camera size={40} className="text-primary opacity-30" />
                <p className="text-sm font-medium opacity-60">Click to upload or drag & drop</p>
                <p className="text-xs opacity-40">JPG, PNG up to 5MB</p>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button type="submit" className="report-btn group">
            <span>Submit Report</span>
            <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </form>

        <style>{`
          .glass-input {
            background: rgba(255, 255, 255, 0.4);
            border: 1px solid var(--border);
            padding: 1rem 1.25rem;
            border-radius: var(--radius-lg);
            outline: none;
            font-size: 1rem;
            transition: all var(--transition-normal);
          }
          .glass-input:focus {
            background: white;
            border-color: var(--primary);
            box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.1);
          }
          .waste-type-btn {
            background: rgba(255, 255, 255, 0.5);
            border: 1px solid var(--border);
            padding: 0.75rem;
            border-radius: var(--radius-md);
            text-align: center;
            cursor: pointer;
            font-size: 0.9rem;
            font-weight: 600;
            transition: all var(--transition-fast);
          }
          .waste-type-btn:hover {
            border-color: var(--primary);
            background: var(--eco-mint);
          }
          .upload-zone {
            border: 2px dashed var(--border);
            border-radius: var(--radius-lg);
            background: rgba(255, 255, 255, 0.2);
            cursor: pointer;
            transition: all var(--transition-normal);
          }
          .upload-zone:hover {
            border-color: var(--primary);
            background: rgba(16, 185, 129, 0.05);
          }
          .report-btn {
            width: 100%;
            background: linear-gradient(135deg, var(--primary), var(--primary-hover));
            color: white;
            padding: 1.25rem;
            border-radius: var(--radius-xl);
            font-weight: 700;
            font-size: 1.1rem;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.75rem;
            box-shadow: 0 10px 20px -5px rgba(16, 185, 129, 0.3);
            transition: all var(--transition-normal);
          }
          .report-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 15px 30px -5px rgba(16, 185, 129, 0.4);
          }
        `}</style>
      </motion.div>
    </div>
  );
}

export default ReportWaste;