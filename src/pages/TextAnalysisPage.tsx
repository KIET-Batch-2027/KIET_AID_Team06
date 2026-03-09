import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Languages, TrendingUp, Heart, AlertTriangle, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

const sampleTexts = [
  { lang: "Tulu", text: "ಎಂಕಲೆನ ಊರುಡು ನೀರ್ ಇಜ್ಜಿ. ಮಕ್ಕಳೆಗ್ ಶಾಲೆಗ್ ಪೋಪಿನ ರಡ್ಡ್ ಇಜ್ಜಿ." },
  { lang: "Konkani", text: "आमच्या गावात पाणी नाही. भुरग्यांक शिकपाक शाळा ना." },
  { lang: "Santali", text: "ᱟᱢᱟᱜ ᱟᱹᱛᱩ ᱨᱮ ᱫᱟᱜ ᱵᱟᱝ ᱢᱮᱱᱟᱜᱼᱟ᱾ ᱦᱚᱯᱚᱱ ᱠᱚ ᱚᱞ ᱧᱮᱞ ᱵᱟᱝ ᱫᱟᱲᱮᱭᱟᱜᱼᱟ᱾" },
];

type AnalysisResult = {
  language: string;
  confidence: number;
  sentiment: "Positive" | "Negative" | "Neutral";
  sentimentScore: number;
  emotion: string;
  issueCategory: string;
  keywords: string[];
};

const mockAnalyze = (): AnalysisResult => ({
  language: "Tulu",
  confidence: 94.2,
  sentiment: "Negative",
  sentimentScore: 0.82,
  emotion: "Concern",
  issueCategory: "Water & Education",
  keywords: ["water scarcity", "school access", "children"],
});

export default function TextAnalysisPage() {
  const [text, setText] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleAnalyze = () => {
    if (!text.trim()) return;
    setIsAnalyzing(true);
    setResult(null);
    setTimeout(() => {
      setResult(mockAnalyze());
      setIsAnalyzing(false);
    }, 2000);
  };

  const sentimentColor = (s: string) =>
    s === "Positive" ? "bg-primary/15 text-primary border-primary/30" :
    s === "Negative" ? "bg-destructive/15 text-destructive border-destructive/30" :
    "bg-tribal-gold/15 text-tribal-gold border-tribal-gold/30";

  return (
    <div className="container mx-auto px-6 py-8 max-w-4xl">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-display font-bold mb-2">Text Sentiment Analyzer</h1>
        <p className="text-muted-foreground mb-8">Enter tribal language text to detect sentiment, emotions, and community issues</p>
      </motion.div>

      {/* Sample Texts */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-4">
        <p className="text-sm text-muted-foreground mb-2">Try a sample:</p>
        <div className="flex flex-wrap gap-2">
          {sampleTexts.map((s) => (
            <button
              key={s.lang}
              onClick={() => setText(s.text)}
              className="text-xs px-3 py-1.5 rounded-full border border-border bg-card hover:bg-muted transition-colors"
            >
              {s.lang} Sample
            </button>
          ))}
        </div>
      </motion.div>

      {/* Input */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card rounded-xl p-6 mb-6">
        <div className="flex items-center gap-2 mb-3">
          <FileText className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium">Input Text</span>
          {text.length > 0 && (
            <Badge variant="secondary" className="ml-auto text-xs">
              <Languages className="h-3 w-3 mr-1" />
              Auto-detecting language...
            </Badge>
          )}
        </div>
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or paste tribal language text here (Tulu, Konkani, or Santali)..."
          className="min-h-[160px] resize-none bg-background/50 border-border/50 text-base"
        />
        <div className="flex justify-between items-center mt-4">
          <span className="text-xs text-muted-foreground">{text.length} characters</span>
          <Button onClick={handleAnalyze} disabled={!text.trim() || isAnalyzing} className="gap-2">
            {isAnalyzing ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                Analyze Text
              </>
            )}
          </Button>
        </div>
      </motion.div>

      {/* Results */}
      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid md:grid-cols-2 gap-4"
          >
            {/* Language */}
            <div className="glass-card rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <Languages className="h-4 w-4 text-tribal-forest" />
                <span className="text-sm font-medium">Detected Language</span>
              </div>
              <p className="text-2xl font-display font-bold">{result.language}</p>
              <div className="mt-2 flex items-center gap-2">
                <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                  <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${result.confidence}%` }} />
                </div>
                <span className="text-xs text-muted-foreground">{result.confidence}%</span>
              </div>
            </div>

            {/* Sentiment */}
            <div className="glass-card rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="h-4 w-4 text-tribal-clay" />
                <span className="text-sm font-medium">Sentiment</span>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-2xl font-display font-bold px-3 py-1 rounded-lg border ${sentimentColor(result.sentiment)}`}>
                  {result.sentiment}
                </span>
                <span className="text-sm text-muted-foreground">Score: {result.sentimentScore}</span>
              </div>
            </div>

            {/* Emotion */}
            <div className="glass-card rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <Heart className="h-4 w-4 text-tribal-terracotta" />
                <span className="text-sm font-medium">Emotion</span>
              </div>
              <p className="text-2xl font-display font-bold">{result.emotion}</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {["Happy", "Angry", "Sad", "Concern"].map((e) => (
                  <span
                    key={e}
                    className={`text-xs px-2 py-1 rounded-full border ${e === result.emotion ? "bg-tribal-terracotta/15 border-tribal-terracotta/30 text-tribal-terracotta" : "bg-muted border-border text-muted-foreground"}`}
                  >
                    {e}
                  </span>
                ))}
              </div>
            </div>

            {/* Issue */}
            <div className="glass-card rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="h-4 w-4 text-tribal-gold" />
                <span className="text-sm font-medium">Detected Issue</span>
              </div>
              <p className="text-2xl font-display font-bold">{result.issueCategory}</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {result.keywords.map((k) => (
                  <span key={k} className="text-xs px-2 py-1 rounded-full bg-tribal-gold/10 border border-tribal-gold/20 text-tribal-gold">
                    {k}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
