import { useState } from "react";
import { motion } from "framer-motion";
import { Upload, FileSpreadsheet, Play, Languages, TrendingUp, Heart, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";

const mockPosts = [
  { id: 1, text: "ಎಂಕಲೆನ ಊರುಡು ನೀರ್ ಇಜ್ಜಿ", lang: "Tulu", sentiment: "Negative", emotion: "Concern", issue: "Water" },
  { id: 2, text: "आमच्या शाळेंत नवे शिक्षक आयले", lang: "Konkani", sentiment: "Positive", emotion: "Happy", issue: "Education" },
  { id: 3, text: "ᱟᱢᱟᱜ ᱟᱹᱛᱩ ᱨᱮ ᱫᱟᱜ ᱵᱟᱝ ᱢᱮᱱᱟᱜᱼᱟ", lang: "Santali", sentiment: "Negative", emotion: "Sad", issue: "Water" },
  { id: 4, text: "ಎಂಕಲೆಗ್ ಹೊಸ ರಸ್ತೆ ಆಂಡ್", lang: "Tulu", sentiment: "Positive", emotion: "Happy", issue: "Infrastructure" },
  { id: 5, text: "दवाखान्यांत दोतोर ना", lang: "Konkani", sentiment: "Negative", emotion: "Angry", issue: "Health" },
];

const sentimentBadge = (s: string) =>
  s === "Positive" ? "bg-primary/15 text-primary border-primary/30" :
  s === "Negative" ? "bg-destructive/15 text-destructive border-destructive/30" :
  "bg-tribal-gold/15 text-tribal-gold border-tribal-gold/30";

export default function SocialMediaPage() {
  const [uploaded, setUploaded] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);

  return (
    <div className="container mx-auto px-6 py-8 max-w-5xl">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-display font-bold mb-2">Social Media Data Analysis</h1>
        <p className="text-muted-foreground mb-8">Upload and analyze social media datasets in bulk</p>
      </motion.div>

      {/* Upload */}
      {!uploaded ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          onClick={() => setUploaded(true)}
          className="glass-card rounded-xl p-12 flex flex-col items-center cursor-pointer border-2 border-dashed border-border hover:border-primary/40 transition-colors"
        >
          <Upload className="h-12 w-12 text-muted-foreground mb-4" />
          <p className="font-medium mb-1">Drop your dataset here</p>
          <p className="text-sm text-muted-foreground">Supports CSV, JSON, Excel files</p>
          <div className="flex gap-2 mt-4">
            <Badge variant="secondary"><FileSpreadsheet className="h-3 w-3 mr-1" />CSV</Badge>
            <Badge variant="secondary">JSON</Badge>
            <Badge variant="secondary">XLSX</Badge>
          </div>
        </motion.div>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <FileSpreadsheet className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">tribal_posts_dataset.csv</span>
              <Badge variant="secondary">{mockPosts.length} posts</Badge>
            </div>
            {!analyzed && (
              <Button onClick={() => setAnalyzed(true)} className="gap-2">
                <Play className="h-4 w-4" /> Analyze All
              </Button>
            )}
          </div>

          <div className="glass-card rounded-xl overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="w-12">#</TableHead>
                  <TableHead>Post Text</TableHead>
                  {analyzed && (
                    <>
                      <TableHead>Language</TableHead>
                      <TableHead>Sentiment</TableHead>
                      <TableHead>Emotion</TableHead>
                      <TableHead>Issue</TableHead>
                    </>
                  )}
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockPosts.map((post) => (
                  <TableRow key={post.id}>
                    <TableCell className="text-muted-foreground">{post.id}</TableCell>
                    <TableCell className="max-w-xs truncate">{post.text}</TableCell>
                    {analyzed && (
                      <>
                        <TableCell><Badge variant="outline">{post.lang}</Badge></TableCell>
                        <TableCell><span className={`text-xs px-2 py-1 rounded-full border ${sentimentBadge(post.sentiment)}`}>{post.sentiment}</span></TableCell>
                        <TableCell className="text-sm">{post.emotion}</TableCell>
                        <TableCell><Badge variant="secondary">{post.issue}</Badge></TableCell>
                      </>
                    )}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </motion.div>
      )}
    </div>
  );
}
