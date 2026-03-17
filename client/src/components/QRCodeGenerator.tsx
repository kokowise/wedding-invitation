import { useState, useRef, useEffect, useCallback } from "react";
import { Download, QrCode, Image as ImageIcon, Palette, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface QRCodeGeneratorProps {
  url: string;
  groomName?: string;
  brideName?: string;
  onSave?: (qrDataUrl: string) => void;
}

const QR_STYLES = [
  { value: "classic", label: "Classic Rose ❤️" },
  { value: "golden", label: "Golden Blossom 🌸" },
  { value: "moonlight", label: "Moonlight 🌙" },
  { value: "lavender", label: "Lavender Dream 💜" },
  { value: "emerald", label: "Emerald Romance 🌿" },
];

const STYLE_CONFIGS: Record<string, { bg: string; fg: string; accent: string; emoji: string }> = {
  classic: { bg: "#1a0a0a", fg: "#d4af37", accent: "#c0392b", emoji: "❤️" },
  golden: { bg: "#fdf6e3", fg: "#8b6914", accent: "#d4af37", emoji: "🌸" },
  moonlight: { bg: "#0a0e1a", fg: "#a8c4e0", accent: "#4a6fa5", emoji: "🌙" },
  lavender: { bg: "#1a0a2e", fg: "#d7bde2", accent: "#9b59b6", emoji: "💜" },
  emerald: { bg: "#0a1f0f", fg: "#a9dfbf", accent: "#27ae60", emoji: "🌿" },
};

// Simple QR code generator using a public API approach rendered on canvas
function generateQRMatrix(text: string): boolean[][] {
  // We'll use a simple approach with a public QR API rendered via Image
  // Return empty matrix as placeholder - actual QR is drawn via canvas
  return [];
}

export default function QRCodeGenerator({ url, groomName, brideName, onSave }: QRCodeGeneratorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [style, setStyle] = useState("classic");
  const [bgImageUrl, setBgImageUrl] = useState("");
  const [customText, setCustomText] = useState(groomName && brideName ? `${groomName} & ${brideName}` : "");
  const [generated, setGenerated] = useState(false);

  const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(url)}&bgcolor=transparent&color=${STYLE_CONFIGS[style].fg.replace("#", "")}&format=png&margin=0`;

  const drawQR = useCallback(async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 400, H = 500;
    canvas.width = W;
    canvas.height = H;

    const cfg = STYLE_CONFIGS[style];

    // Background
    if (bgImageUrl) {
      try {
        const bgImg = new Image();
        bgImg.crossOrigin = "anonymous";
        await new Promise<void>((res, rej) => {
          bgImg.onload = () => res();
          bgImg.onerror = () => rej();
          bgImg.src = bgImageUrl;
        });
        ctx.drawImage(bgImg, 0, 0, W, H);
        // Overlay
        ctx.fillStyle = `${cfg.bg}cc`;
        ctx.fillRect(0, 0, W, H);
      } catch {
        ctx.fillStyle = cfg.bg;
        ctx.fillRect(0, 0, W, H);
      }
    } else {
      // Gradient background
      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, cfg.bg);
      grad.addColorStop(0.5, `${cfg.accent}33`);
      grad.addColorStop(1, cfg.bg);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
    }

    // Decorative border
    ctx.strokeStyle = cfg.accent;
    ctx.lineWidth = 2;
    ctx.strokeRect(12, 12, W - 24, H - 24);
    ctx.strokeStyle = `${cfg.accent}60`;
    ctx.lineWidth = 1;
    ctx.strokeRect(18, 18, W - 36, H - 36);

    // Corner decorations
    const corners = [[30, 30], [W - 30, 30], [30, H - 30], [W - 30, H - 30]];
    ctx.font = "20px serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    corners.forEach(([x, y]) => ctx.fillText(cfg.emoji, x, y));

    // Title text
    ctx.fillStyle = cfg.fg;
    ctx.font = "bold 14px 'Noto Sans Myanmar', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillText("မင်္ဂလာဆောင် ဖိတ်ကြားလွှာ", W / 2, 45);

    // Divider line
    ctx.strokeStyle = `${cfg.accent}80`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(80, 70);
    ctx.lineTo(W - 80, 70);
    ctx.stroke();

    // Couple names
    if (customText) {
      ctx.fillStyle = cfg.fg;
      ctx.font = "bold 18px 'Great Vibes', 'Dancing Script', cursive";
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText(customText, W / 2, 80);
    }

    // QR Code
    try {
      const qrImg = new Image();
      qrImg.crossOrigin = "anonymous";
      await new Promise<void>((res, rej) => {
        qrImg.onload = () => res();
        qrImg.onerror = () => rej();
        qrImg.src = qrApiUrl;
      });

      // White background for QR
      const qrSize = 200;
      const qrX = (W - qrSize) / 2;
      const qrY = customText ? 120 : 100;

      // QR container with rounded corners effect
      ctx.fillStyle = "rgba(255,255,255,0.95)";
      ctx.beginPath();
      const r = 12;
      ctx.moveTo(qrX + r, qrY);
      ctx.lineTo(qrX + qrSize - r, qrY);
      ctx.arcTo(qrX + qrSize, qrY, qrX + qrSize, qrY + r, r);
      ctx.lineTo(qrX + qrSize, qrY + qrSize - r);
      ctx.arcTo(qrX + qrSize, qrY + qrSize, qrX + qrSize - r, qrY + qrSize, r);
      ctx.lineTo(qrX + r, qrY + qrSize);
      ctx.arcTo(qrX, qrY + qrSize, qrX, qrY + qrSize - r, r);
      ctx.lineTo(qrX, qrY + r);
      ctx.arcTo(qrX, qrY, qrX + r, qrY, r);
      ctx.closePath();
      ctx.fill();

      // Heart overlay on QR center
      ctx.font = "24px serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(cfg.emoji, W / 2, qrY + qrSize / 2);

      ctx.drawImage(qrImg, qrX + 10, qrY + 10, qrSize - 20, qrSize - 20);

      // Re-draw heart on top of QR
      ctx.fillStyle = "white";
      ctx.beginPath();
      ctx.arc(W / 2, qrY + qrSize / 2, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = "20px serif";
      ctx.fillText(cfg.emoji, W / 2, qrY + qrSize / 2);

      // Bottom text
      const bottomY = qrY + qrSize + 20;
      ctx.fillStyle = `${cfg.fg}cc`;
      ctx.font = "11px 'Noto Sans Myanmar', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText("QR Code ကို Scan ပြုလုပ်ပါ", W / 2, bottomY);

      // URL text
      ctx.fillStyle = `${cfg.fg}80`;
      ctx.font = "9px monospace";
      const shortUrl = url.length > 40 ? url.substring(0, 37) + "..." : url;
      ctx.fillText(shortUrl, W / 2, bottomY + 18);

      // Bottom emoji row
      ctx.font = "16px serif";
      const emojiRow = [cfg.emoji, "💍", cfg.emoji];
      emojiRow.forEach((e, i) => {
        ctx.fillText(e, W / 2 + (i - 1) * 30, H - 40);
      });

    } catch (err) {
      ctx.fillStyle = cfg.fg;
      ctx.font = "12px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("QR Code (scan URL)", W / 2, 250);
    }

    setGenerated(true);
  }, [style, bgImageUrl, customText, url, qrApiUrl]);

  useEffect(() => {
    drawQR();
  }, [drawQR]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = `wedding-qr-${groomName || "invitation"}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    if (onSave) onSave(canvas.toDataURL("image/png"));
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-center">
        <canvas
          ref={canvasRef}
          className="rounded-2xl shadow-2xl max-w-full"
          style={{ maxWidth: "300px", border: "1px solid rgba(212,175,55,0.2)" }}
        />
      </div>

      <div className="space-y-3">
        <div>
          <Label className="text-amber-200/80 text-xs">QR Style</Label>
          <Select value={style} onValueChange={setStyle}>
            <SelectTrigger className="mt-1 bg-white/5 border-amber-400/20 text-amber-100">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-zinc-900 border-amber-400/20">
              {QR_STYLES.map((s) => (
                <SelectItem key={s.value} value={s.value} className="text-amber-100">{s.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label className="text-amber-200/80 text-xs font-myanmar">Couple Names (QR ပေါ်တွင် ပြသမည်)</Label>
          <Input
            value={customText}
            onChange={(e) => setCustomText(e.target.value)}
            className="mt-1 bg-white/5 border-amber-400/20 text-amber-100 font-myanmar"
            placeholder="မောင်ကျော်နန္ဒ & မသဲသီရိဇော်"
          />
        </div>

        <div>
          <Label className="text-amber-200/80 text-xs flex items-center gap-1">
            <ImageIcon className="w-3 h-3" /> Background Image URL (ရွေးချယ်နိုင်)
          </Label>
          <Input
            value={bgImageUrl}
            onChange={(e) => setBgImageUrl(e.target.value)}
            className="mt-1 bg-white/5 border-amber-400/20 text-amber-100 placeholder:text-amber-300/30"
            placeholder="https://example.com/flower-bg.jpg"
          />
        </div>

        <Button
          onClick={handleDownload}
          className="w-full font-myanmar"
          style={{ background: "linear-gradient(135deg, #c0392b, #e74c3c)" }}
        >
          <Download className="w-4 h-4 mr-2" />
          QR Code ဒေါင်းလုပ်ရယူမည်
        </Button>
      </div>
    </div>
  );
}
