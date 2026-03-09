import { motion } from "framer-motion";
import { ArrowRight, FileText, Mic, BarChart3, Brain, Heart, AlertTriangle, Radio, Share2, PieChart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

const languages = [
  { name: "Tulu", region: "Karnataka Coast", speakers: "1.8M+", color: "from-tribal-forest to-tribal-moss" },
  { name: "Konkani", region: "Goa & Western India", speakers: "7.6M+", color: "from-tribal-clay to-tribal-terracotta" },
  { name: "Santali", region: "Eastern India", speakers: "7.6M+", color: "from-tribal-gold to-tribal-clay" },
];

const features = [
  { icon: Brain, title: "AI Sentiment Detection", desc: "Deep learning models trained on tribal language patterns" },
  { icon: Heart, title: "Emotion Recognition", desc: "Detect happiness, anger, sadness, concern, and more" },
  { icon: AlertTriangle, title: "Issue Detection", desc: "Identify water, education, health, and infrastructure issues" },
  { icon: Mic, title: "Voice Analysis", desc: "Speech-to-text with tribal language support" },
  { icon: Share2, title: "Social Media Analysis", desc: "Bulk analysis of social media datasets" },
  { icon: PieChart, title: "Analytics Dashboard", desc: "Visual insights with interactive charts" },
];

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-full">
      {/* Hero Section */}
      <section className="hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-tribal-forest blur-3xl animate-float" />
          <div className="absolute bottom-10 right-20 w-96 h-96 rounded-full bg-tribal-gold blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />
        </div>

        <div className="relative container mx-auto px-6 py-16 md:py-24">
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="max-w-3xl"
          >
            <motion.div variants={item} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/20 border border-primary/30 text-primary-foreground/80 text-sm mb-6">
              <Radio className="h-3 w-3" />
              <span>AI-Powered Tribal Language Intelligence</span>
            </motion.div>

            <motion.h1 variants={item} className="text-4xl md:text-6xl font-display font-bold text-primary-foreground leading-tight mb-4">
              TribalSense
            </motion.h1>

            <motion.p variants={item} className="text-lg md:text-xl text-primary-foreground/70 mb-8 max-w-2xl">
              Analyze tribal language inputs — Tulu, Konkani, and Santali — to detect sentiment, emotions, and community issues using advanced AI and NLP techniques.
            </motion.p>

            <motion.div variants={item} className="flex flex-wrap gap-3">
              <Button
                size="lg"
                onClick={() => navigate("/text-analysis")}
                className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2 shadow-lg"
              >
                <FileText className="h-4 w-4" />
                Start Text Analysis
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate("/voice-analysis")}
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 gap-2"
              >
                <Mic className="h-4 w-4" />
                Try Voice Analysis
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate("/analytics")}
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 gap-2"
              >
                <BarChart3 className="h-4 w-4" />
                View Dashboard
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Supported Languages */}
      <section className="container mx-auto px-6 py-16">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <h2 className="text-3xl font-display font-bold mb-3">Supported Tribal Languages</h2>
          <p className="text-muted-foreground max-w-lg mx-auto">Our AI models are trained on authentic tribal language data for accurate analysis</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {languages.map((lang, i) => (
            <motion.div
              key={lang.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass-card rounded-xl overflow-hidden"
            >
              <div className={`h-2 bg-gradient-to-r ${lang.color}`} />
              <div className="p-6">
                <h3 className="font-display font-bold text-xl mb-1">{lang.name}</h3>
                <p className="text-muted-foreground text-sm mb-3">{lang.region}</p>
                <div className="flex items-center gap-2">
                  <span className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground">{lang.speakers} speakers</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-muted/50 py-16">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold mb-3">Platform Features</h2>
            <p className="text-muted-foreground max-w-lg mx-auto">Comprehensive AI tools for tribal language intelligence</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {features.map((feat, i) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ scale: 1.02 }}
                className="glass-card rounded-xl p-6 cursor-default"
              >
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <feat.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">{feat.title}</h3>
                <p className="text-muted-foreground text-sm">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-6 py-16 text-center">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
          <h2 className="text-2xl md:text-3xl font-display font-bold mb-4">Ready to Understand Tribal Communities?</h2>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">Start analyzing tribal language data to uncover community sentiment and pressing issues.</p>
          <Button size="lg" onClick={() => navigate("/text-analysis")} className="gap-2">
            Get Started <ArrowRight className="h-4 w-4" />
          </Button>
        </motion.div>
      </section>
    </div>
  );
}
