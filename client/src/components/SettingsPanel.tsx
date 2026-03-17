import { useState } from "react";
import { X, Settings, Palette, Music, Image, MapPin, Type, Zap, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PRESET_TRACKS } from "./MusicPlayer";
import type { InvitationData } from "./InvitationCard";

interface SettingsPanelProps {
  data: InvitationData;
  onChange: (data: Partial<InvitationData>) => void;
  onClose: () => void;
}

const THEME_PRESETS = [
  { id: "rose", label: "Rose Garden", bg: "linear-gradient(135deg,#c0392b,#e8a0a0)", emoji: "🌹" },
  { id: "moonlight", label: "Moonlight", bg: "linear-gradient(135deg,#1a2a4a,#4a6fa5)", emoji: "🌙" },
  { id: "golden", label: "Golden Blossom", bg: "linear-gradient(135deg,#d4af37,#f5e6a3)", emoji: "🌸" },
  { id: "lavender", label: "Lavender Dream", bg: "linear-gradient(135deg,#9b59b6,#d7bde2)", emoji: "💜" },
  { id: "emerald", label: "Emerald Romance", bg: "linear-gradient(135deg,#27ae60,#a9dfbf)", emoji: "🌿" },
];

const EMOJI_OPTIONS = [
  "❤️", "💕", "💖", "💗", "💓", "🌹", "🌸", "🌺", "🌼", "🌷",
  "💐", "✨", "⭐", "🌟", "💫", "🦋", "🕊️", "💍", "👑", "🌙",
  "🌿", "🍃", "🌾", "🎊", "🎉", "🥂", "💒", "🎀", "🪷", "🌻",
];

const ANIMATION_STYLES = [
  { value: "hearts", label: "Hearts ❤️" },
  { value: "petals", label: "Flower Petals 🌸" },
  { value: "stars", label: "Stars ✨" },
  { value: "mixed", label: "Mixed 🎊" },
];

export default function SettingsPanel({ data, onChange, onClose }: SettingsPanelProps) {
  const [animSpeed, setAnimSpeed] = useState(
    data.animationSpeed === "slow" ? 33 : data.animationSpeed === "fast" ? 100 : 66
  );
  const [animDensity, setAnimDensity] = useState(
    data.animationDensity === "low" ? 33 : data.animationDensity === "high" ? 100 : 66
  );

  const speedLabel = animSpeed < 50 ? "slow" : animSpeed < 80 ? "medium" : "fast";
  const densityLabel = animDensity < 50 ? "low" : animDensity < 80 ? "medium" : "high";

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div
        className="relative w-full sm:max-w-lg max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl shadow-2xl"
        style={{ background: "linear-gradient(160deg, #1a0a0a 0%, #2d1515 100%)", border: "1px solid rgba(212,175,55,0.3)" }}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between p-5 border-b border-amber-400/20"
          style={{ background: "rgba(26,10,10,0.95)", backdropFilter: "blur(8px)" }}>
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-amber-400" />
            <h2 className="text-amber-200 font-display text-lg font-semibold">Settings</h2>
            <span className="text-amber-300/60 font-myanmar text-sm">ပြင်ဆင်ရန်</span>
          </div>
          <button onClick={onClose} className="text-amber-300/60 hover:text-amber-300 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5">
          <Tabs defaultValue="names">
            <TabsList className="grid grid-cols-5 mb-5 bg-white/5 rounded-xl p-1">
              <TabsTrigger value="names" className="rounded-lg text-xs data-[state=active]:bg-amber-600 data-[state=active]:text-white">
                <Type className="w-3 h-3" />
              </TabsTrigger>
              <TabsTrigger value="theme" className="rounded-lg text-xs data-[state=active]:bg-amber-600 data-[state=active]:text-white">
                <Palette className="w-3 h-3" />
              </TabsTrigger>
              <TabsTrigger value="animation" className="rounded-lg text-xs data-[state=active]:bg-amber-600 data-[state=active]:text-white">
                <Zap className="w-3 h-3" />
              </TabsTrigger>
              <TabsTrigger value="music" className="rounded-lg text-xs data-[state=active]:bg-amber-600 data-[state=active]:text-white">
                <Music className="w-3 h-3" />
              </TabsTrigger>
              <TabsTrigger value="venue" className="rounded-lg text-xs data-[state=active]:bg-amber-600 data-[state=active]:text-white">
                <MapPin className="w-3 h-3" />
              </TabsTrigger>
            </TabsList>

            {/* Names & Details */}
            <TabsContent value="names" className="space-y-4">
              <p className="text-amber-300 font-myanmar text-sm font-semibold">နာမည် & အသေးစိတ်</p>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-amber-200/80 text-xs font-myanmar">ကျောင်းသားနာမည် (သားကြီး)</Label>
                  <Input value={data.groomName} onChange={(e) => onChange({ groomName: e.target.value })}
                    className="mt-1 bg-white/5 border-amber-400/20 text-amber-100 placeholder:text-amber-300/30 font-myanmar"
                    placeholder="မောင်ကျော်နန္ဒ" />
                </div>
                <div>
                  <Label className="text-amber-200/80 text-xs font-myanmar">ကျောင်းသူနာမည် (သမီး)</Label>
                  <Input value={data.brideName} onChange={(e) => onChange({ brideName: e.target.value })}
                    className="mt-1 bg-white/5 border-amber-400/20 text-amber-100 placeholder:text-amber-300/30 font-myanmar"
                    placeholder="မသဲသီရိဇော်" />
                </div>
              </div>

              <div>
                <Label className="text-amber-200/80 text-xs font-myanmar">သားကြီး မိဘများ</Label>
                <Textarea value={data.groomParents || ""} onChange={(e) => onChange({ groomParents: e.target.value })}
                  className="mt-1 bg-white/5 border-amber-400/20 text-amber-100 placeholder:text-amber-300/30 font-myanmar text-sm"
                  placeholder="ဦးမောင်ဝင်း + ဒေါ်စုစုသော် တို့၏ တတိယမြောက် သား" rows={2} />
              </div>

              <div>
                <Label className="text-amber-200/80 text-xs font-myanmar">သမီး မိဘများ</Label>
                <Textarea value={data.brideParents || ""} onChange={(e) => onChange({ brideParents: e.target.value })}
                  className="mt-1 bg-white/5 border-amber-400/20 text-amber-100 placeholder:text-amber-300/30 font-myanmar text-sm"
                  placeholder="ဦးဇော်မင်းမြတ် + မဆွေဇင်ဝင်း တို့၏ တစ်ဦးတည်းသော သမီး" rows={2} />
              </div>

              <div>
                <Label className="text-amber-200/80 text-xs font-myanmar">သားကြီး ဘွဲ့/ရာထူး</Label>
                <Input value={data.groomTitle || ""} onChange={(e) => onChange({ groomTitle: e.target.value })}
                  className="mt-1 bg-white/5 border-amber-400/20 text-amber-100 placeholder:text-amber-300/30 font-myanmar text-sm"
                  placeholder="B.A English; M.M.U Control Systems" />
              </div>

              <div>
                <Label className="text-amber-200/80 text-xs font-myanmar">သမီး ဘွဲ့/ရာထူး</Label>
                <Input value={data.brideTitle || ""} onChange={(e) => onChange({ brideTitle: e.target.value })}
                  className="mt-1 bg-white/5 border-amber-400/20 text-amber-100 placeholder:text-amber-300/30 font-myanmar text-sm"
                  placeholder="ဒဿမတန်း | အ.ထ.က ၂ ဗန်းမော်" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-amber-200/80 text-xs font-myanmar">ရက်စွဲ</Label>
                  <Input value={data.weddingDate} onChange={(e) => onChange({ weddingDate: e.target.value })}
                    className="mt-1 bg-white/5 border-amber-400/20 text-amber-100 font-myanmar"
                    placeholder="၂၀၂၅ ဇန်နဝါရီ ၁" />
                </div>
                <div>
                  <Label className="text-amber-200/80 text-xs font-myanmar">အချိန်</Label>
                  <Input value={data.weddingTime} onChange={(e) => onChange({ weddingTime: e.target.value })}
                    className="mt-1 bg-white/5 border-amber-400/20 text-amber-100 font-myanmar"
                    placeholder="မနက် ၁၀:၀၀ နာရီ" />
                </div>
              </div>

              <div>
                <Label className="text-amber-200/80 text-xs font-myanmar">ဖိတ်စာ စာသား</Label>
                <Textarea value={data.invitationText || ""} onChange={(e) => onChange({ invitationText: e.target.value })}
                  className="mt-1 bg-white/5 border-amber-400/20 text-amber-100 placeholder:text-amber-300/30 font-myanmar text-sm"
                  placeholder="တို့၏ မင်္ဂလာဧည့်ခံပွဲသို့ ကြွရောက်ချီးမြှင့်ပေးပါရန်..." rows={3} />
              </div>
            </TabsContent>

            {/* Theme */}
            <TabsContent value="theme" className="space-y-4">
              <p className="text-amber-300 font-myanmar text-sm font-semibold">Theme & Color</p>

              <div className="grid grid-cols-1 gap-2">
                {THEME_PRESETS.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => onChange({ themeColor: t.id })}
                    className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
                      data.themeColor === t.id ? "border-amber-400" : "border-white/10 hover:border-white/30"
                    }`}
                  >
                    <div className="w-8 h-8 rounded-full flex-shrink-0" style={{ background: t.bg }} />
                    <span className="text-amber-200 text-sm">{t.emoji} {t.label}</span>
                    {data.themeColor === t.id && <span className="ml-auto text-amber-400">✓</span>}
                  </button>
                ))}
              </div>

              <div>
                <Label className="text-amber-200/80 text-xs">Custom Color (Hex)</Label>
                <div className="flex gap-2 mt-1">
                  <Input
                    type="color"
                    value={data.customColor || "#c0392b"}
                    onChange={(e) => onChange({ customColor: e.target.value, themeColor: "custom" })}
                    className="w-12 h-10 p-1 bg-transparent border-amber-400/20 cursor-pointer"
                  />
                  <Input
                    value={data.customColor || ""}
                    onChange={(e) => onChange({ customColor: e.target.value })}
                    className="flex-1 bg-white/5 border-amber-400/20 text-amber-100"
                    placeholder="#c0392b"
                  />
                </div>
              </div>

              <div>
                <Label className="text-amber-200/80 text-xs font-myanmar">Emoji ရွေးချယ်ရန်</Label>
                <div className="grid grid-cols-8 gap-1 mt-2">
                  {EMOJI_OPTIONS.map((e) => (
                    <button
                      key={e}
                      onClick={() => onChange({ emoji: e })}
                      className={`text-xl p-1.5 rounded-lg transition-all hover:bg-white/10 ${
                        data.emoji === e ? "bg-amber-600/30 ring-1 ring-amber-400" : ""
                      }`}
                    >
                      {e}
                    </button>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* Animation */}
            <TabsContent value="animation" className="space-y-4">
              <p className="text-amber-300 font-myanmar text-sm font-semibold">Animation Settings</p>

              <div>
                <Label className="text-amber-200/80 text-xs font-myanmar">Animation Style</Label>
                <Select value={data.animationStyle || "hearts"} onValueChange={(v) => onChange({ animationStyle: v })}>
                  <SelectTrigger className="mt-1 bg-white/5 border-amber-400/20 text-amber-100">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-900 border-amber-400/20">
                    {ANIMATION_STYLES.map((s) => (
                      <SelectItem key={s.value} value={s.value} className="text-amber-100">{s.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-amber-200/80 text-xs font-myanmar">
                  Speed: <span className="text-amber-400">{speedLabel}</span>
                </Label>
                <Slider
                  value={[animSpeed]}
                  onValueChange={([v]) => { setAnimSpeed(v); onChange({ animationSpeed: v < 50 ? "slow" : v < 80 ? "medium" : "fast" }); }}
                  min={0} max={100} step={1}
                  className="mt-2"
                />
                <div className="flex justify-between text-amber-300/40 text-xs mt-1">
                  <span>Slow</span><span>Medium</span><span>Fast</span>
                </div>
              </div>

              <div>
                <Label className="text-amber-200/80 text-xs font-myanmar">
                  Density: <span className="text-amber-400">{densityLabel}</span>
                </Label>
                <Slider
                  value={[animDensity]}
                  onValueChange={([v]) => { setAnimDensity(v); onChange({ animationDensity: v < 50 ? "low" : v < 80 ? "medium" : "high" }); }}
                  min={0} max={100} step={1}
                  className="mt-2"
                />
                <div className="flex justify-between text-amber-300/40 text-xs mt-1">
                  <span>Low</span><span>Medium</span><span>High</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white/5 border border-amber-400/10">
                <p className="text-amber-300/60 text-xs font-myanmar">Preview: {data.emoji || "❤️"} particles falling with {speedLabel} speed and {densityLabel} density</p>
              </div>
            </TabsContent>

            {/* Music */}
            <TabsContent value="music" className="space-y-4">
              <p className="text-amber-300 font-myanmar text-sm font-semibold">Background Music</p>

              <div className="space-y-2">
                {PRESET_TRACKS.map((t, i) => (
                  <button
                    key={i}
                    onClick={() => onChange({ musicUrl: t.url, musicName: t.name })}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all text-left ${
                      data.musicUrl === t.url ? "border-amber-400 bg-amber-600/10" : "border-white/10 hover:border-white/30"
                    }`}
                  >
                    <Music className="w-4 h-4 text-amber-400 flex-shrink-0" />
                    <span className="text-amber-200 text-sm">{t.name}</span>
                    {data.musicUrl === t.url && <span className="ml-auto text-amber-400">♪</span>}
                  </button>
                ))}
              </div>

              <div>
                <Label className="text-amber-200/80 text-xs font-myanmar">Custom Music URL</Label>
                <Input
                  value={data.musicUrl || ""}
                  onChange={(e) => onChange({ musicUrl: e.target.value, musicName: "Custom Track" })}
                  className="mt-1 bg-white/5 border-amber-400/20 text-amber-100 placeholder:text-amber-300/30"
                  placeholder="https://example.com/music.mp3"
                />
              </div>

              <div>
                <Label className="text-amber-200/80 text-xs font-myanmar">Track Name</Label>
                <Input
                  value={data.musicName || ""}
                  onChange={(e) => onChange({ musicName: e.target.value })}
                  className="mt-1 bg-white/5 border-amber-400/20 text-amber-100 placeholder:text-amber-300/30"
                  placeholder="My Wedding Song"
                />
              </div>
            </TabsContent>

            {/* Venue */}
            <TabsContent value="venue" className="space-y-4">
              <p className="text-amber-300 font-myanmar text-sm font-semibold">Venue & Location</p>

              <div>
                <Label className="text-amber-200/80 text-xs font-myanmar">ဧည့်ခံပွဲ ကျင်းပမည့်နေရာ</Label>
                <Input value={data.venueName} onChange={(e) => onChange({ venueName: e.target.value })}
                  className="mt-1 bg-white/5 border-amber-400/20 text-amber-100 font-myanmar"
                  placeholder="ဆောင်ခန်းမ / Hotel Name" />
              </div>

              <div>
                <Label className="text-amber-200/80 text-xs font-myanmar">လိပ်စာ</Label>
                <Textarea value={data.venueAddress} onChange={(e) => onChange({ venueAddress: e.target.value })}
                  className="mt-1 bg-white/5 border-amber-400/20 text-amber-100 placeholder:text-amber-300/30 font-myanmar text-sm"
                  placeholder="ရန်ကုန်တိုင်းဒေသကြီး၊ ဗဟန်းမြို့နယ်..." rows={3} />
              </div>

              <div>
                <Label className="text-amber-200/80 text-xs font-myanmar">Google Maps URL</Label>
                <Input value={data.venueMapUrl || ""} onChange={(e) => onChange({ venueMapUrl: e.target.value })}
                  className="mt-1 bg-white/5 border-amber-400/20 text-amber-100 placeholder:text-amber-300/30"
                  placeholder="https://maps.google.com/..." />
              </div>
            </TabsContent>
          </Tabs>

          <div className="mt-5 pt-4 border-t border-amber-400/20">
            <Button onClick={onClose} className="w-full font-myanmar"
              style={{ background: "linear-gradient(135deg, #c0392b, #e74c3c)" }}>
              <Heart className="w-4 h-4 mr-2" />
              သိမ်းဆည်းပြီး ပိတ်မည်
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
