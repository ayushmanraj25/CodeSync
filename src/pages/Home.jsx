import { motion } from "framer-motion";
import { ArrowRight, Recycle, ShieldCheck, Zap } from "lucide-react";
import { Link } from "react-router-dom";

function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-screen"
    >
      {/* Hero Section */}
      <section className="section-padding flex flex-col items-center text-center">
        <motion.div variants={itemVariants} className="container max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            Waste Management <br />
            <span className="text-gradient">Simplified</span>
          </h1>
          <p className="text-xl text-foreground opacity-70 mb-10 max-w-2xl mx-auto">
            Join the movement towards a cleaner planet. EcoTrack uses AI-driven insights to help you manage, track, and recycle waste more efficiently than ever before.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/report" className="btn-primary-large flex items-center justify-center space-x-2">
              <span>Report Waste Now</span>
              <ArrowRight size={20} />
            </Link>
            <Link to="/register" className="btn-secondary-large">
              Join the Community
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="section-padding bg-eco-light/30">
        <div className="container">
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Why Choose EcoTrack?</h2>
            <p className="opacity-60">Smart features designed for a sustainable future.</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Zap className="text-yellow-500" />}
              title="Real-time Tracking"
              description="Monitor your waste collection and recycling progress in real-time with our intuitive dashboard."
            />
            <FeatureCard 
              icon={<ShieldCheck className="text-primary" />}
              title="Verified Reports"
              description="Our system ensures every report is verified by local authorities to maintain transparency and trust."
            />
            <FeatureCard 
              icon={<Recycle className="text-secondary" />}
              title="Eco Rewards"
              description="Earn points for every verified report and redeem them for eco-friendly products and services."
            />
          </div>
        </div>
      </section>

      <style>{`
        .btn-primary-large {
          background: linear-gradient(135deg, var(--primary), var(--primary-hover));
          color: white;
          padding: 1rem 2.5rem;
          border-radius: var(--radius-xl);
          font-weight: 700;
          font-size: 1.1rem;
          box-shadow: 0 4px 20px -5px var(--primary);
          transition: all var(--transition-normal);
        }
        .btn-primary-large:hover {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 0 8px 30px -5px var(--primary);
        }
        .btn-secondary-large {
          background: var(--surface);
          border: 1px solid var(--border);
          color: var(--foreground);
          padding: 1rem 2.5rem;
          border-radius: var(--radius-xl);
          font-weight: 600;
          font-size: 1.1rem;
          transition: all var(--transition-normal);
        }
        .btn-secondary-large:hover {
          background: var(--border);
          transform: translateY(-2px);
        }
      `}</style>
    </motion.div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="glass-card hover:border-primary/30">
      <div className="w-12 h-12 rounded-lg bg-eco-mint flex items-center justify-center mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="opacity-60 leading-relaxed">{description}</p>
    </div>
  );
}

export default Home;