import { useState } from "react";
import { Heart, Star, Sparkles, ChevronRight, Phone, MessageSquare, QrCode, Eye, Settings, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import HeartRain from "@/components/HeartRain";
import InvitationCard from "@/components/InvitationCard";
import QRCodeGenerator from "@/components/QRCodeGenerator";
import type { InvitationData } from "@/components/InvitationCard";

const TEMPLATES = [
  {
    id: "template1",
    name: "Rose Garden",
    desc: "Deep crimson & gold — classic romantic elegance",
    emoji: "🌹",
    preview: { bg: "linear-gradient(135deg, #1a0a0a, #6b2020)", text: "#d4af37" },
  },
  {
    id: "template2",
    name: "Moonlight",
    desc: "Midnight blue with starlight — mysterious & dreamy",
    emoji: "🌙",
    preview: { bg: "linear-gradient(135deg, #0a0e1a, #1a2a4a)", text: "#a8c4e0" },
  },
  {
    id: "template3",
    name: "Golden Blossom",
    desc: "Warm ivory & gold — soft, bright, and joyful",
    emoji: "🌸",
    preview: { bg: "linear-gradient(135deg, #fdf6e3, #fef0c0)", text: "#8b6914" },
  },
  {
    id: "template4",
    name: "Lavender Dream",
    desc: "Deep purple with floating stars — magical & enchanting",
    emoji: "💜",
    preview: { bg: "linear-gradient(135deg, #1a0a2e, #4a2c7a)", text: "#d7bde2" },
  },
  {
    id: "template5",
    name: "Emerald Romance",
    desc: "Forest green & gold — natural, fresh, and timeless",
    emoji: "🌿",
    preview: { bg: "linear-gradient(135deg, #0a1f0f, #1a3a20)", text: "#a9dfbf" },
  },
];

const PACKAGES = [
  { id: "basic", name: "Basic", price: "30,000 MMK", features: ["1 Template", "RSVP System", "Google Maps", "QR Code"] },
  { id: "standard", name: "Standard", price: "50,000 MMK", features: ["All Templates", "Music Player", "Photo Slideshow", "Custom Colors", "Heart Rain Animation"] },
  { id: "premium", name: "Premium", price: "80,000 MMK", features: ["Everything in Standard", "Custom Domain Link", "Admin Dashboard", "Guest Management", "Priority Support"] },
];

const DEMO_DATA: InvitationData = {
  templateId: "template1",
  groomName: "မောင်ကျော်နန္ဒ",
  brideName: "မသဲသီရိဇော်",
  groomParents: "ဦးမောင်ဝင်း + ဒေါ်စုစုသော် တို့၏ တတိယမြောက် သား",
  brideParents: "ဦးဇော်မင်းမြတ် + မဆွေဇင်ဝင်း တို့၏ တစ်ဦးတည်းသော သမီး",
  groomTitle: "B.A English; M.M.U Control Systems",
  brideTitle: "ဒဿမတန်း | အ.ထ.က ၂ ဗန်းမော်",
  weddingDate: "၂၀၂၅ ဇန်နဝါရီ ၁",
  weddingTime: "မနက် ၁၀:၀၀ နာရီ",
  venueName: "ဆောင်ခန်းမ ကြယ်ဆောင်",
  venueAddress: "ရန်ကုန်တိုင်းဒေသကြီး၊ ဗဟန်းမြို့နယ်",
  emoji: "❤️",
};

export default function Home() {
  const [selectedTemplate, setSelectedTemplate] = useState("template1");
  const [showPreview, setShowPreview] = useState(false);
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [orderStep, setOrderStep] = useState(1);

  const [orderData, setOrderData] = useState({
    customerName: "",
    customerPhone: "",
    customerViber: "",
    customerTelegram: "",
    templateId: "template1",
    packageType: "standard",
    groomName: "",
    brideName: "",
    weddingDate: "",
    specialRequests: "",
  });

  const submitOrder = trpc.order.create.useMutation({
    onSuccess: () => {
      toast.success("Order ပေးပို့ပြီးပါပြီ! မကြာမီ ဆက်သွယ်ပေးပါမည်။");
      setShowOrderForm(false);
      setOrderStep(1);
    },
    onError: (e) => toast.error(e.message),
  });

  const previewData: InvitationData = {
    ...DEMO_DATA,
    templateId: selectedTemplate,
  };

  const handleOrderSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!orderData.customerName || !orderData.customerPhone) {
      toast.error("နာမည်နှင့် ဖုန်းနံပါတ် ထည့်သွင်းပါ");
      return;
    }
    submitOrder.mutate(orderData);
  };

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(160deg, #0d0505 0%, #1a0a0a 40%, #0d0505 100%)" }}>
      <HeartRain style="hearts" speed="slow" density="low" />

      {/* Hero */}
      <section className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-4 py-20">
        <div className="animate-fade-in-scale">
          <p className="text-xs tracking-[0.6em] text-amber-300/60 mb-4 font-myanmar">Myanmar Digital Wedding Invitation</p>
          <h1 className="font-script text-6xl md:text-8xl gradient-text-gold mb-4 leading-tight">
            မင်္ဂလာ
          </h1>
          <h2 className="font-display text-2xl md:text-3xl text-amber-200 mb-6 font-light italic">
            Digital Wedding Invitations
          </h2>
          <div className="w-32 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mb-6" />
          <p className="text-amber-300/70 font-myanmar text-sm md:text-base max-w-md mx-auto leading-relaxed mb-10">
            Myanmar Font ပါဝင်သော ရိုမန်တစ် Wedding Invitation ၅ မျိုး<br />
            Heart Rain Animation • Flip Card • RSVP System • Google Maps
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              onClick={() => setShowPreview(true)}
              className="font-myanmar text-base px-8 py-3 h-auto"
              style={{ background: "linear-gradient(135deg, #c0392b, #e74c3c)" }}
            >
              <Eye className="w-4 h-4 mr-2" />
              Template ကြည့်ရှုမည်
            </Button>
            <Button
              onClick={() => setShowOrderForm(true)}
              variant="outline"
              className="font-myanmar text-base px-8 py-3 h-auto border-amber-400/40 text-amber-300 hover:bg-amber-400/10"
            >
              <Heart className="w-4 h-4 mr-2" />
              Order ပေးမည်
            </Button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronRight className="w-5 h-5 text-amber-300/30 rotate-90" />
        </div>
      </section>

      {/* Templates Grid */}
      <section className="relative z-10 px-4 py-16 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs tracking-[0.5em] text-amber-300/50 mb-3 font-myanmar">TEMPLATES</p>
          <h2 className="font-display text-3xl text-amber-200 mb-3">5 Romantic Designs</h2>
          <p className="text-amber-300/60 font-myanmar text-sm">ကြိုက်နှစ်သက်ရာ Template ကို ရွေးချယ်ပါ</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {TEMPLATES.map((t) => (
            <div
              key={t.id}
              onClick={() => { setSelectedTemplate(t.id); setShowPreview(true); }}
              className="group cursor-pointer rounded-2xl overflow-hidden border border-white/10 hover:border-amber-400/40 transition-all hover:scale-[1.02] hover:shadow-2xl"
            >
              <div className="h-40 flex flex-col items-center justify-center relative" style={{ background: t.preview.bg }}>
                <div className="text-4xl mb-2 group-hover:animate-float">{t.emoji}</div>
                <p className="font-script text-2xl" style={{ color: t.preview.text }}>{t.name}</p>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all" />
              </div>
              <div className="p-4" style={{ background: "rgba(255,255,255,0.03)" }}>
                <h3 className="text-amber-200 font-semibold mb-1">{t.emoji} {t.name}</h3>
                <p className="text-amber-300/50 text-xs">{t.desc}</p>
                <div className="mt-3 flex items-center gap-1 text-amber-400 text-xs">
                  <Eye className="w-3 h-3" />
                  <span>Click to preview</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="relative z-10 px-4 py-16 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl text-amber-200 mb-3">Features</h2>
          <p className="text-amber-300/60 font-myanmar text-sm">ပါဝင်သော အင်္ဂါရပ်များ</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[
            { icon: "💌", title: "Flip Card Animation", desc: "ထိပြီး ဖွင့်ကြည့်နိုင်" },
            { icon: "❤️", title: "Heart Rain", desc: "Romantic Animation" },
            { icon: "🎵", title: "Music Player", desc: "Background Music" },
            { icon: "📍", title: "Google Maps", desc: "Venue Location" },
            { icon: "✅", title: "RSVP System", desc: "Guest Confirmation" },
            { icon: "📱", title: "QR Code", desc: "Easy Sharing" },
            { icon: "🎨", title: "5 Templates", desc: "Myanmar Font Support" },
            { icon: "⚙️", title: "Customizable", desc: "Colors, Emoji, Music" },
            { icon: "👑", title: "Admin Panel", desc: "Order Management" },
          ].map((f) => (
            <div key={f.title} className="rounded-xl p-4 border border-white/10 hover:border-amber-400/20 transition-all"
              style={{ background: "rgba(255,255,255,0.03)" }}>
              <div className="text-2xl mb-2">{f.icon}</div>
              <p className="text-amber-200 text-sm font-semibold">{f.title}</p>
              <p className="text-amber-300/50 text-xs mt-1 font-myanmar">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Packages */}
      <section className="relative z-10 px-4 py-16 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl text-amber-200 mb-3">Packages</h2>
          <p className="text-amber-300/60 font-myanmar text-sm">ကြိုက်နှစ်သက်ရာ Package ကို ရွေးချယ်ပါ</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PACKAGES.map((pkg, i) => (
            <div
              key={pkg.id}
              className={`rounded-2xl p-5 border transition-all ${
                i === 1
                  ? "border-amber-400/60 scale-[1.02]"
                  : "border-white/10 hover:border-amber-400/20"
              }`}
              style={{ background: i === 1 ? "rgba(212,175,55,0.08)" : "rgba(255,255,255,0.03)" }}
            >
              {i === 1 && (
                <div className="text-center mb-3">
                  <span className="text-xs px-3 py-1 rounded-full font-myanmar"
                    style={{ background: "linear-gradient(135deg, #c0392b, #e74c3c)", color: "white" }}>
                    ⭐ Most Popular
                  </span>
                </div>
              )}
              <h3 className="text-amber-200 font-display text-xl font-semibold text-center mb-1">{pkg.name}</h3>
              <p className="text-amber-400 text-center text-lg font-bold mb-4">{pkg.price}</p>
              <ul className="space-y-2 mb-5">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-amber-300/70 text-sm font-myanmar">
                    <Check className="w-3 h-3 text-green-400 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                onClick={() => { setOrderData(d => ({ ...d, packageType: pkg.id })); setShowOrderForm(true); }}
                className="w-full font-myanmar"
                style={i === 1 ? { background: "linear-gradient(135deg, #c0392b, #e74c3c)" } : {}}
                variant={i === 1 ? "default" : "outline"}
              >
                Order ပေးမည်
              </Button>
            </div>
          ))}
        </div>
      </section>

      {/* QR Demo */}
      <section className="relative z-10 px-4 py-16 max-w-2xl mx-auto text-center">
        <h2 className="font-display text-3xl text-amber-200 mb-3">QR Code Generator</h2>
        <p className="text-amber-300/60 font-myanmar text-sm mb-8">Custom Background ဖြင့် QR Code ဖန်တီးနိုင်</p>
        <Button
          onClick={() => setShowQR(true)}
          className="font-myanmar px-8 py-3 h-auto"
          style={{ background: "linear-gradient(135deg, #c0392b, #e74c3c)" }}
        >
          <QrCode className="w-4 h-4 mr-2" />
          QR Code ကြည့်ရှုမည်
        </Button>
      </section>

      {/* Footer */}
      <footer className="relative z-10 text-center py-10 border-t border-amber-400/10">
        <div className="text-3xl mb-3">❤️</div>
        <p className="font-script text-2xl text-amber-300 mb-2">Myanmar Wedding Invitations</p>
        <p className="text-amber-300/40 text-xs font-myanmar">Digital မင်္ဂလာဖိတ်ကြားလွှာ ဝန်ဆောင်မှု</p>
      </footer>

      {/* Template Preview Dialog */}
      <Dialog open={showPreview} onOpenChange={setShowPreview}>
        <DialogContent className="max-w-sm p-0 overflow-hidden" style={{ background: "#0d0505", border: "1px solid rgba(212,175,55,0.2)" }}>
          <DialogHeader className="p-4 pb-0">
            <DialogTitle className="text-amber-200 font-myanmar text-sm">
              Template Preview — {TEMPLATES.find(t => t.id === selectedTemplate)?.emoji} {TEMPLATES.find(t => t.id === selectedTemplate)?.name}
            </DialogTitle>
          </DialogHeader>
          <div className="p-4 space-y-3">
            {/* Template selector */}
            <div className="flex gap-2 overflow-x-auto pb-1">
              {TEMPLATES.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setSelectedTemplate(t.id)}
                  className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    selectedTemplate === t.id ? "text-white" : "text-amber-300/60 border border-white/10"
                  }`}
                  style={selectedTemplate === t.id ? { background: "linear-gradient(135deg, #c0392b, #e74c3c)" } : {}}
                >
                  {t.emoji} {t.name}
                </button>
              ))}
            </div>

            <InvitationCard data={previewData} preview />

            <Button
              onClick={() => { setOrderData(d => ({ ...d, templateId: selectedTemplate })); setShowPreview(false); setShowOrderForm(true); }}
              className="w-full font-myanmar"
              style={{ background: "linear-gradient(135deg, #c0392b, #e74c3c)" }}
            >
              <Heart className="w-4 h-4 mr-2" />
              ဤ Template ဖြင့် Order ပေးမည်
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Order Form Dialog */}
      <Dialog open={showOrderForm} onOpenChange={setShowOrderForm}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto" style={{ background: "#1a0a0a", border: "1px solid rgba(212,175,55,0.2)" }}>
          <DialogHeader>
            <DialogTitle className="text-amber-200 font-myanmar">Order ပေးမည် 💌</DialogTitle>
          </DialogHeader>

          <form onSubmit={handleOrderSubmit} className="space-y-4">
            {/* Step 1: Contact */}
            <div className="space-y-3">
              <p className="text-amber-300/60 text-xs font-myanmar">ဆက်သွယ်ရေး အချက်အလက်</p>

              <div>
                <Label className="text-amber-200/80 text-xs font-myanmar">အမည် *</Label>
                <Input value={orderData.customerName} onChange={(e) => setOrderData(d => ({ ...d, customerName: e.target.value }))}
                  className="mt-1 bg-white/5 border-amber-400/20 text-amber-100 font-myanmar"
                  placeholder="သင့်အမည်" required />
              </div>

              <div>
                <Label className="text-amber-200/80 text-xs">Phone *</Label>
                <Input value={orderData.customerPhone} onChange={(e) => setOrderData(d => ({ ...d, customerPhone: e.target.value }))}
                  className="mt-1 bg-white/5 border-amber-400/20 text-amber-100"
                  placeholder="09xxxxxxxxx" required />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label className="text-amber-200/80 text-xs">Viber</Label>
                  <Input value={orderData.customerViber} onChange={(e) => setOrderData(d => ({ ...d, customerViber: e.target.value }))}
                    className="mt-1 bg-white/5 border-amber-400/20 text-amber-100"
                    placeholder="09xxxxxxxxx" />
                </div>
                <div>
                  <Label className="text-amber-200/80 text-xs">Telegram</Label>
                  <Input value={orderData.customerTelegram} onChange={(e) => setOrderData(d => ({ ...d, customerTelegram: e.target.value }))}
                    className="mt-1 bg-white/5 border-amber-400/20 text-amber-100"
                    placeholder="@username" />
                </div>
              </div>
            </div>

            <div className="border-t border-amber-400/10 pt-3 space-y-3">
              <p className="text-amber-300/60 text-xs font-myanmar">မင်္ဂလာဆောင် အချက်အလက်</p>

              <div>
                <Label className="text-amber-200/80 text-xs">Template</Label>
                <Select value={orderData.templateId} onValueChange={(v) => setOrderData(d => ({ ...d, templateId: v }))}>
                  <SelectTrigger className="mt-1 bg-white/5 border-amber-400/20 text-amber-100">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-900 border-amber-400/20">
                    {TEMPLATES.map((t) => (
                      <SelectItem key={t.id} value={t.id} className="text-amber-100">{t.emoji} {t.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-amber-200/80 text-xs">Package</Label>
                <Select value={orderData.packageType} onValueChange={(v) => setOrderData(d => ({ ...d, packageType: v }))}>
                  <SelectTrigger className="mt-1 bg-white/5 border-amber-400/20 text-amber-100">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-900 border-amber-400/20">
                    {PACKAGES.map((p) => (
                      <SelectItem key={p.id} value={p.id} className="text-amber-100">{p.name} — {p.price}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label className="text-amber-200/80 text-xs font-myanmar">သားကြီး နာမည်</Label>
                  <Input value={orderData.groomName} onChange={(e) => setOrderData(d => ({ ...d, groomName: e.target.value }))}
                    className="mt-1 bg-white/5 border-amber-400/20 text-amber-100 font-myanmar"
                    placeholder="မောင်..." />
                </div>
                <div>
                  <Label className="text-amber-200/80 text-xs font-myanmar">သမီး နာမည်</Label>
                  <Input value={orderData.brideName} onChange={(e) => setOrderData(d => ({ ...d, brideName: e.target.value }))}
                    className="mt-1 bg-white/5 border-amber-400/20 text-amber-100 font-myanmar"
                    placeholder="မ..." />
                </div>
              </div>

              <div>
                <Label className="text-amber-200/80 text-xs font-myanmar">မင်္ဂလာဆောင် ရက်</Label>
                <Input value={orderData.weddingDate} onChange={(e) => setOrderData(d => ({ ...d, weddingDate: e.target.value }))}
                  className="mt-1 bg-white/5 border-amber-400/20 text-amber-100 font-myanmar"
                  placeholder="၂၀၂၅ ဇန်နဝါရီ ၁" />
              </div>

              <div>
                <Label className="text-amber-200/80 text-xs font-myanmar">အထူး တောင်းဆိုချက်</Label>
                <Textarea value={orderData.specialRequests} onChange={(e) => setOrderData(d => ({ ...d, specialRequests: e.target.value }))}
                  className="mt-1 bg-white/5 border-amber-400/20 text-amber-100 font-myanmar text-sm"
                  placeholder="ထပ်ဆောင်း တောင်းဆိုချက်များ..." rows={2} />
              </div>
            </div>

            <Button type="submit" disabled={submitOrder.isPending}
              className="w-full font-myanmar py-3 text-base"
              style={{ background: "linear-gradient(135deg, #c0392b, #e74c3c)" }}>
              <Heart className="w-4 h-4 mr-2" />
              {submitOrder.isPending ? "ပေးပို့နေသည်..." : "Order ပေးပို့မည်"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      {/* QR Code Dialog */}
      <Dialog open={showQR} onOpenChange={setShowQR}>
        <DialogContent className="max-w-sm" style={{ background: "#1a0a0a", border: "1px solid rgba(212,175,55,0.2)" }}>
          <DialogHeader>
            <DialogTitle className="text-amber-200 font-myanmar">QR Code Generator</DialogTitle>
          </DialogHeader>
          <QRCodeGenerator
            url={`${window.location.origin}/invite/demo`}
            groomName="မောင်ကျော်နန္ဒ"
            brideName="မသဲသီရိဇော်"
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
