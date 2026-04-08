import { motion } from "framer-motion";
import { Activity, Leaf, AlertCircle, BarChart3 } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.4 } }
};

function Dashboard() {
  return (
    <div className="container" style={{ paddingTop: "2rem", paddingBottom: "4rem" }}>
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "0.5rem" }}>My Dashboard</h1>
        <p style={{ opacity: 0.6, fontSize: "1.1rem" }}>Track your environmental impact and active reports.</p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "1.5rem",
          marginBottom: "2.5rem"
        }}
      >
        <StatCard icon={<Leaf size={24} style={{ color: "var(--primary)" }} />} label="Total Eco Points" value="1,250" trend="+150 this month" />
        <StatCard icon={<AlertCircle size={24} style={{ color: "var(--accent)" }} />} label="Active Reports" value="3" trend="2 pending verification" />
        <StatCard icon={<Activity size={24} style={{ color: "var(--secondary)" }} />} label="Waste Processed" value="45 kg" trend="Top 10% of users" />
        <StatCard icon={<BarChart3 size={24} style={{ color: "#a855f7" }} />} label="Recycling Rate" value="82%" trend="+5% from last month" />
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "2rem" }}>
        <div className="glass glass-card" style={{ height: "380px", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "1rem" }}>
          <BarChart3 size={48} style={{ color: "var(--primary)", opacity: 0.4 }} />
          <p style={{ opacity: 0.5 }}>Impact Chart — Coming Soon</p>
        </div>

        <div className="glass glass-card" style={{ height: "380px", display: "flex", flexDirection: "column" }}>
          <h3 style={{ fontWeight: 700, fontSize: "1.1rem", marginBottom: "1rem" }}>Recent Activity</h3>
          <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {[
              { title: "Reported Plastic Waste", time: "2 days ago", loc: "Central Park" },
              { title: "Recycled Paper Bundle", time: "4 days ago", loc: "Downtown" },
              { title: "Organic Compost Drop", time: "1 week ago", loc: "Garden District" },
              { title: "Battery Disposal", time: "2 weeks ago", loc: "Eco Center" },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem", padding: "0.75rem", borderRadius: "0.5rem", background: "rgba(0,0,0,0.04)" }}>
                <div style={{ background: "rgba(16,185,129,0.15)", padding: "0.5rem", borderRadius: "999px", flexShrink: 0 }}>
                  <Leaf size={14} style={{ color: "var(--primary)" }} />
                </div>
                <div>
                  <p style={{ fontWeight: 600, fontSize: "0.875rem" }}>{item.title}</p>
                  <p style={{ fontSize: "0.75rem", opacity: 0.6 }}>{item.time} • {item.loc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, trend }) {
  return (
    <motion.div variants={itemVariants} className="glass glass-card" style={{ display: "flex", alignItems: "flex-start", gap: "1rem", padding: "1.25rem" }}>
      <div style={{ background: "rgba(255,255,255,0.7)", padding: "0.75rem", borderRadius: "0.75rem", border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)", flexShrink: 0 }}>
        {icon}
      </div>
      <div>
        <p style={{ fontSize: "0.85rem", fontWeight: 600, opacity: 0.7, marginBottom: "0.25rem" }}>{label}</p>
        <h3 style={{ fontSize: "1.75rem", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: "0.4rem" }}>{value}</h3>
        <p style={{ fontSize: "0.75rem", opacity: 0.6, background: "rgba(0,0,0,0.05)", display: "inline-block", padding: "0.2rem 0.6rem", borderRadius: "0.4rem" }}>{trend}</p>
      </div>
    </motion.div>
  );
}

export default Dashboard;