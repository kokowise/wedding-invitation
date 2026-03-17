import { useState } from "react";
import { Heart, Phone, User, MessageSquare, Users, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

interface RSVPFormProps {
  invitationId: number;
  groomName: string;
  brideName: string;
  themeColor?: string;
}

export default function RSVPForm({ invitationId, groomName, brideName, themeColor }: RSVPFormProps) {
  const [attending, setAttending] = useState<boolean | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [guests, setGuests] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const submitRsvp = trpc.rsvp.submit.useMutation({
    onSuccess: () => {
      setSubmitted(true);
      toast.success("RSVP ပေးပို့ပြီးပါပြီ! ကျေးဇူးတင်ပါသည်။");
    },
    onError: (err) => toast.error(err.message),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) { toast.error("နာမည် ထည့်သွင်းပါ"); return; }
    if (attending === null) { toast.error("တက်ရောက်မည်/မတက်ရောက်နိုင် ရွေးချယ်ပါ"); return; }
    submitRsvp.mutate({ invitationId, guestName: name, guestPhone: phone, attending, message, numberOfGuests: guests });
  };

  const isDark = ["rose", "moonlight", "lavender", "emerald"].includes(themeColor || "rose");

  if (submitted) {
    return (
      <div className="text-center py-10 animate-fade-in-scale">
        <div className="text-6xl mb-4">{attending ? "🎉" : "💌"}</div>
        <h3 className={`font-display text-2xl mb-2 ${isDark ? "text-amber-200" : "text-amber-800"}`}>
          {attending ? "ကျေးဇူးတင်ပါသည်!" : "သတင်းပေးပို့မှုအတွက် ကျေးဇူးတင်ပါသည်"}
        </h3>
        <p className={`font-myanmar text-sm ${isDark ? "text-amber-300/70" : "text-amber-700/70"}`}>
          {attending
            ? `${groomName} & ${brideName} တို့၏ မင်္ဂလာပွဲသို့ ကြွရောက်ချီးမြှင့်ပေးမည့်အတွက် ဝမ်းသာပါသည်!`
            : "ဖိတ်ကြားလွှာ လက်ခံပေးမှုအတွက် ကျေးဇူးတင်ပါသည်။"}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="text-center mb-6">
        <h3 className={`font-display text-xl font-semibold mb-1 ${isDark ? "text-amber-200" : "text-amber-800"}`}>
          RSVP
        </h3>
        <p className={`font-myanmar text-sm ${isDark ? "text-amber-300/70" : "text-amber-700"}`}>
          ကြွရောက်ချီးမြှင့်ပေးပါမည်လော?
        </p>
      </div>

      {/* Attending Choice */}
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setAttending(true)}
          className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${
            attending === true
              ? "border-green-400 bg-green-400/10"
              : isDark ? "border-white/10 hover:border-green-400/50" : "border-gray-200 hover:border-green-400/50"
          }`}
        >
          <CheckCircle className={`w-6 h-6 ${attending === true ? "text-green-400" : isDark ? "text-white/40" : "text-gray-400"}`} />
          <span className={`font-myanmar text-sm font-semibold ${attending === true ? "text-green-400" : isDark ? "text-white/60" : "text-gray-600"}`}>
            မင်္ဂလာပွဲ တက်ရောက်မည်
          </span>
        </button>
        <button
          type="button"
          onClick={() => setAttending(false)}
          className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${
            attending === false
              ? "border-red-400 bg-red-400/10"
              : isDark ? "border-white/10 hover:border-red-400/50" : "border-gray-200 hover:border-red-400/50"
          }`}
        >
          <XCircle className={`w-6 h-6 ${attending === false ? "text-red-400" : isDark ? "text-white/40" : "text-gray-400"}`} />
          <span className={`font-myanmar text-sm font-semibold ${attending === false ? "text-red-400" : isDark ? "text-white/60" : "text-gray-600"}`}>
            မတက်ရောက်နိုင်ပါ
          </span>
        </button>
      </div>

      {/* Name */}
      <div>
        <Label className={`text-xs font-myanmar ${isDark ? "text-amber-200/80" : "text-amber-800"}`}>
          <User className="w-3 h-3 inline mr-1" />အမည်
        </Label>
        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={`mt-1 font-myanmar ${isDark ? "bg-white/5 border-amber-400/20 text-amber-100 placeholder:text-amber-300/30" : "border-amber-200"}`}
          placeholder="သင့်အမည်"
          required
        />
      </div>

      {/* Phone */}
      <div>
        <Label className={`text-xs font-myanmar ${isDark ? "text-amber-200/80" : "text-amber-800"}`}>
          <Phone className="w-3 h-3 inline mr-1" />ဖုန်းနံပါတ် (ရွေးချယ်နိုင်)
        </Label>
        <Input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className={`mt-1 ${isDark ? "bg-white/5 border-amber-400/20 text-amber-100 placeholder:text-amber-300/30" : "border-amber-200"}`}
          placeholder="09xxxxxxxxx"
        />
      </div>

      {/* Number of guests */}
      {attending === true && (
        <div>
          <Label className={`text-xs font-myanmar ${isDark ? "text-amber-200/80" : "text-amber-800"}`}>
            <Users className="w-3 h-3 inline mr-1" />တက်ရောက်မည့် ဦးရေ
          </Label>
          <div className="flex items-center gap-3 mt-1">
            <button type="button" onClick={() => setGuests(Math.max(1, guests - 1))}
              className={`w-8 h-8 rounded-full border flex items-center justify-center ${isDark ? "border-amber-400/30 text-amber-300" : "border-amber-300 text-amber-700"}`}>
              -
            </button>
            <span className={`text-lg font-semibold ${isDark ? "text-amber-200" : "text-amber-800"}`}>{guests}</span>
            <button type="button" onClick={() => setGuests(Math.min(20, guests + 1))}
              className={`w-8 h-8 rounded-full border flex items-center justify-center ${isDark ? "border-amber-400/30 text-amber-300" : "border-amber-300 text-amber-700"}`}>
              +
            </button>
          </div>
        </div>
      )}

      {/* Message */}
      <div>
        <Label className={`text-xs font-myanmar ${isDark ? "text-amber-200/80" : "text-amber-800"}`}>
          <MessageSquare className="w-3 h-3 inline mr-1" />မင်္ဂလာဆုတောင်းစကား (ရွေးချယ်နိုင်)
        </Label>
        <Textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`mt-1 font-myanmar text-sm ${isDark ? "bg-white/5 border-amber-400/20 text-amber-100 placeholder:text-amber-300/30" : "border-amber-200"}`}
          placeholder="မင်္ဂလာဆုတောင်းစကားများ ရေးသားနိုင်ပါသည်..."
          rows={3}
        />
      </div>

      <Button
        type="submit"
        disabled={submitRsvp.isPending}
        className="w-full font-myanmar py-3 text-base"
        style={{ background: "linear-gradient(135deg, #c0392b, #e74c3c)" }}
      >
        <Heart className="w-4 h-4 mr-2" />
        {submitRsvp.isPending ? "ပေးပို့နေသည်..." : "ပေးပို့မည်"}
      </Button>
    </form>
  );
}
