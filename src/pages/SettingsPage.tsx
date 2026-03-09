import { motion } from "framer-motion";
import { Settings, Globe, Bell, Palette, Database, Shield } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

const settingsSections = [
  {
    title: "Language Preferences",
    icon: Globe,
    settings: [
      { label: "Enable Tulu analysis", defaultChecked: true },
      { label: "Enable Konkani analysis", defaultChecked: true },
      { label: "Enable Santali analysis", defaultChecked: true },
    ],
  },
  {
    title: "Notifications",
    icon: Bell,
    settings: [
      { label: "Analysis completion alerts", defaultChecked: true },
      { label: "Weekly insight reports", defaultChecked: false },
      { label: "Issue severity alerts", defaultChecked: true },
    ],
  },
  {
    title: "Appearance",
    icon: Palette,
    settings: [
      { label: "Compact mode", defaultChecked: false },
      { label: "Show confidence scores", defaultChecked: true },
    ],
  },
  {
    title: "Data & Privacy",
    icon: Shield,
    settings: [
      { label: "Store analysis history", defaultChecked: true },
      { label: "Anonymous usage analytics", defaultChecked: false },
    ],
  },
];

export default function SettingsPage() {
  return (
    <div className="container mx-auto px-6 py-8 max-w-3xl">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-display font-bold mb-2">Settings</h1>
        <p className="text-muted-foreground mb-8">Configure your TribalSense platform</p>
      </motion.div>

      <div className="space-y-6">
        {settingsSections.map((section, i) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card rounded-xl p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <section.icon className="h-4 w-4 text-primary" />
              <h3 className="font-display font-semibold">{section.title}</h3>
            </div>
            <div className="space-y-4">
              {section.settings.map((setting) => (
                <div key={setting.label} className="flex items-center justify-between">
                  <Label className="text-sm text-muted-foreground cursor-pointer">{setting.label}</Label>
                  <Switch defaultChecked={setting.defaultChecked} />
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
