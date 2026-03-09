import { motion } from "framer-motion";
import { Lightbulb, Download, FileText, TrendingDown, AlertTriangle, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const insights = [
  {
    title: "Water Scarcity Crisis",
    desc: "42% of analyzed posts relate to water issues. Tulu-speaking communities in coastal Karnataka report severe water shortages affecting daily life and agriculture.",
    severity: "Critical",
    emotion: "Concern & Frustration",
    regions: ["Karnataka Coast", "Dakshina Kannada"],
  },
  {
    title: "Healthcare Access Gap",
    desc: "35% of posts mention health-related issues. Lack of nearby hospitals and doctors is a recurring theme across all three language communities.",
    severity: "High",
    emotion: "Anger & Helplessness",
    regions: ["Rural Goa", "Jharkhand"],
  },
  {
    title: "Education Infrastructure",
    desc: "28% of discussions focus on education. School access, teacher shortage, and language-based education barriers are primary concerns.",
    severity: "High",
    emotion: "Sadness & Hope",
    regions: ["Eastern India", "Tribal Belts"],
  },
];

export default function InsightsPage() {
  return (
    <div className="container mx-auto px-6 py-8 max-w-4xl">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold mb-2">Insights & Reports</h1>
          <p className="text-muted-foreground">AI-generated community intelligence summaries</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2"><Download className="h-4 w-4" />PDF</Button>
          <Button variant="outline" className="gap-2"><FileText className="h-4 w-4" />CSV</Button>
        </div>
      </motion.div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="metric-card text-center">
          <TrendingDown className="h-6 w-6 text-destructive mx-auto mb-2" />
          <p className="text-2xl font-display font-bold">52%</p>
          <p className="text-xs text-muted-foreground">Negative Sentiment Rate</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="metric-card text-center">
          <AlertTriangle className="h-6 w-6 text-tribal-gold mx-auto mb-2" />
          <p className="text-2xl font-display font-bold">Water</p>
          <p className="text-xs text-muted-foreground">Top Community Issue</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="metric-card text-center">
          <Users className="h-6 w-6 text-primary mx-auto mb-2" />
          <p className="text-2xl font-display font-bold">Concern</p>
          <p className="text-xs text-muted-foreground">Dominant Emotion</p>
        </motion.div>
      </div>

      {/* Insights */}
      <div className="space-y-4">
        {insights.map((insight, i) => (
          <motion.div
            key={insight.title}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 + i * 0.1 }}
            className="glass-card rounded-xl p-6"
          >
            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-lg bg-tribal-gold/15 flex items-center justify-center shrink-0 mt-0.5">
                <Lightbulb className="h-5 w-5 text-tribal-gold" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-display font-semibold text-lg">{insight.title}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${insight.severity === "Critical" ? "bg-destructive/15 text-destructive" : "bg-tribal-clay/15 text-tribal-clay"}`}>
                    {insight.severity}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{insight.desc}</p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs px-2 py-1 rounded-full bg-muted border border-border">Emotion: {insight.emotion}</span>
                  {insight.regions.map((r) => (
                    <span key={r} className="text-xs px-2 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary">{r}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Generate */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-8 text-center">
        <Button size="lg" className="gap-2">
          <Lightbulb className="h-4 w-4" />
          Generate Full Report
        </Button>
      </motion.div>
    </div>
  );
}
