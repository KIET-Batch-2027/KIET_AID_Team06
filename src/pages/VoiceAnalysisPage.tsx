import { useState } from "react";
import { motion } from "framer-motion";
import { Mic, MicOff, Languages, TrendingUp, Heart, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function VoiceAnalysisPage() {
  const [isRecording, setIsRecording] = useState(false);
  const [hasResult, setHasResult] = useState(false);

  const toggleRecording = () => {
    if (isRecording) {
      setIsRecording(false);
      setTimeout(() => setHasResult(true), 1500);
    } else {
      setIsRecording(true);
      setHasResult(false);
    }
  };

  return (
    <div className="container mx-auto px-6 py-8 max-w-4xl">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-display font-bold mb-2">Voice Analysis</h1>
        <p className="text-muted-foreground mb-8">Record tribal language speech for real-time analysis</p>
      </motion.div>

      {/* Microphone */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card rounded-xl p-10 flex flex-col items-center mb-8"
      >
        <motion.button
          onClick={toggleRecording}
          whileTap={{ scale: 0.95 }}
          className={`h-32 w-32 rounded-full flex items-center justify-center transition-all duration-300 ${
            isRecording
              ? "bg-destructive shadow-[0_0_40px_rgba(220,50,50,0.3)]"
              : "tribal-gradient shadow-[0_0_40px_rgba(50,100,60,0.2)] hover:shadow-[0_0_50px_rgba(50,100,60,0.3)]"
          }`}
        >
          {isRecording ? <MicOff className="h-10 w-10 text-destructive-foreground" /> : <Mic className="h-10 w-10 text-primary-foreground" />}
        </motion.button>

        <p className="mt-6 text-muted-foreground text-sm">
          {isRecording ? "Recording... Click to stop" : "Click to start recording"}
        </p>

        {/* Waveform */}
        {isRecording && (
          <div className="flex items-center gap-1 mt-6 h-12">
            {Array.from({ length: 30 }).map((_, i) => (
              <motion.div
                key={i}
                className="w-1 rounded-full bg-primary"
                animate={{ height: [8, Math.random() * 40 + 8, 8] }}
                transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.05 }}
              />
            ))}
          </div>
        )}

        {/* Transcription */}
        {hasResult && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 w-full max-w-lg"
          >
            <p className="text-sm text-muted-foreground mb-2">Transcription:</p>
            <div className="bg-muted rounded-lg p-4 text-sm">
              "ಎಂಕಲೆನ ಊರುಡು ಆಸ್ಪತ್ರೆ ಇಜ್ಜಿ. ಬೇನೆ ಬಂಡ ದೂರ ಪೋವೊಡು."
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Results */}
      {hasResult && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid md:grid-cols-2 gap-4"
        >
          <div className="glass-card rounded-xl p-5">
            <div className="flex items-center gap-2 mb-2"><Languages className="h-4 w-4 text-primary" /><span className="text-sm font-medium">Language</span></div>
            <p className="text-xl font-display font-bold">Tulu <span className="text-sm text-muted-foreground font-normal ml-2">91.8% confidence</span></p>
          </div>
          <div className="glass-card rounded-xl p-5">
            <div className="flex items-center gap-2 mb-2"><TrendingUp className="h-4 w-4 text-tribal-clay" /><span className="text-sm font-medium">Sentiment</span></div>
            <p className="text-xl font-display font-bold text-destructive">Negative</p>
          </div>
          <div className="glass-card rounded-xl p-5">
            <div className="flex items-center gap-2 mb-2"><Heart className="h-4 w-4 text-tribal-terracotta" /><span className="text-sm font-medium">Emotion</span></div>
            <p className="text-xl font-display font-bold">Frustration</p>
          </div>
          <div className="glass-card rounded-xl p-5">
            <div className="flex items-center gap-2 mb-2"><AlertTriangle className="h-4 w-4 text-tribal-gold" /><span className="text-sm font-medium">Issue</span></div>
            <p className="text-xl font-display font-bold">Healthcare Access</p>
          </div>
        </motion.div>
      )}
    </div>
  );
}
