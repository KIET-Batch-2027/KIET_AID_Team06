import { motion } from "framer-motion";
import { BarChart3, FileText, TrendingDown, AlertTriangle, Languages } from "lucide-react";
import {
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, LineChart, Line, Legend,
} from "recharts";

const sentimentData = [
  { name: "Positive", value: 28, fill: "hsl(145, 35%, 28%)" },
  { name: "Negative", value: 52, fill: "hsl(0, 65%, 50%)" },
  { name: "Neutral", value: 20, fill: "hsl(42, 80%, 55%)" },
];

const emotionData = [
  { emotion: "Concern", count: 34 },
  { emotion: "Anger", count: 22 },
  { emotion: "Sadness", count: 18 },
  { emotion: "Happy", count: 16 },
  { emotion: "Fear", count: 10 },
];

const issueData = [
  { issue: "Water", count: 42 },
  { issue: "Health", count: 35 },
  { issue: "Education", count: 28 },
  { issue: "Infrastructure", count: 22 },
  { issue: "Agriculture", count: 18 },
  { issue: "Employment", count: 15 },
];

const languageData = [
  { name: "Tulu", value: 40, fill: "hsl(145, 35%, 28%)" },
  { name: "Konkani", value: 35, fill: "hsl(18, 65%, 55%)" },
  { name: "Santali", value: 25, fill: "hsl(42, 80%, 55%)" },
];

const trendData = [
  { month: "Jan", positive: 30, negative: 45, neutral: 25 },
  { month: "Feb", positive: 25, negative: 50, neutral: 25 },
  { month: "Mar", positive: 35, negative: 40, neutral: 25 },
  { month: "Apr", positive: 28, negative: 52, neutral: 20 },
  { month: "May", positive: 32, negative: 48, neutral: 20 },
  { month: "Jun", positive: 38, negative: 42, neutral: 20 },
];

const metrics = [
  { title: "Total Analyzed", value: "2,847", icon: FileText, color: "text-primary" },
  { title: "Negative Sentiment", value: "52%", icon: TrendingDown, color: "text-destructive" },
  { title: "Top Issue", value: "Water", icon: AlertTriangle, color: "text-tribal-gold" },
  { title: "Most Used Lang", value: "Tulu", icon: Languages, color: "text-tribal-forest" },
];

export default function AnalyticsDashboardPage() {
  return (
    <div className="container mx-auto px-6 py-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-display font-bold mb-2">Analytics Dashboard</h1>
        <p className="text-muted-foreground mb-8">Visual insights from tribal language analysis</p>
      </motion.div>

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {metrics.map((m, i) => (
          <motion.div
            key={m.title}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="metric-card"
          >
            <div className="flex items-center gap-2 mb-2">
              <m.icon className={`h-4 w-4 ${m.color}`} />
              <span className="text-xs text-muted-foreground">{m.title}</span>
            </div>
            <p className="text-2xl font-display font-bold">{m.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        {/* Sentiment Pie */}
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card rounded-xl p-6">
          <h3 className="font-display font-semibold mb-4">Sentiment Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={sentimentData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                {sentimentData.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Emotion Bar */}
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="glass-card rounded-xl p-6">
          <h3 className="font-display font-semibold mb-4">Emotion Frequency</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={emotionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="emotion" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="count" fill="hsl(var(--tribal-clay))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Issues Horizontal */}
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card rounded-xl p-6">
          <h3 className="font-display font-semibold mb-4">Top Community Issues</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={issueData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis type="number" tick={{ fontSize: 12 }} />
              <YAxis type="category" dataKey="issue" tick={{ fontSize: 12 }} width={90} />
              <Tooltip />
              <Bar dataKey="count" fill="hsl(var(--tribal-forest))" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Language Donut */}
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="glass-card rounded-xl p-6">
          <h3 className="font-display font-semibold mb-4">Language Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={languageData} cx="50%" cy="50%" innerRadius={70} outerRadius={100} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                {languageData.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Trend Line */}
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="glass-card rounded-xl p-6">
        <h3 className="font-display font-semibold mb-4">Sentiment Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="positive" stroke="hsl(145, 35%, 28%)" strokeWidth={2} dot={{ r: 4 }} />
            <Line type="monotone" dataKey="negative" stroke="hsl(0, 65%, 50%)" strokeWidth={2} dot={{ r: 4 }} />
            <Line type="monotone" dataKey="neutral" stroke="hsl(42, 80%, 55%)" strokeWidth={2} dot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
}
