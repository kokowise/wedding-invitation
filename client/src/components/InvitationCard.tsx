import { useState } from "react";
import { MapPin, Calendar, Clock, ChevronDown } from "lucide-react";

export interface InvitationData {
  id?: number;
  slug?: string;
  templateId: string;
  groomName: string;
  brideName: string;
  groomParents?: string;
  brideParents?: string;
  groomTitle?: string;
  brideTitle?: string;
  weddingDate: string;
  weddingTime: string;
  venueName: string;
  venueAddress: string;
  venueMapUrl?: string;
  venueMapLat?: string;
  venueMapLng?: string;
  themeColor?: string;
  customColor?: string;
  emoji?: string;
  animationStyle?: string;
  animationSpeed?: string;
  animationDensity?: string;
  musicUrl?: string;
  musicName?: string;
  coverMessage?: string;
  invitationText?: string;
  photos?: string[];
  isPublished?: boolean;
}

interface InvitationCardProps {
  data: InvitationData;
  preview?: boolean;
  onFlip?: (flipped: boolean) => void;
}

// ── Template 1: Rose Garden ──────────────────────────────────────────────────
function Template1({ data, flipped, onFlip }: { data: InvitationData; flipped: boolean; onFlip: () => void }) {
  return (
    <div className={`flip-card w-full ${flipped ? "flipped" : ""}`} style={{ height: "600px" }} onClick={onFlip}>
      <div className="flip-card-inner">
        {/* Front */}
        <div
          className="flip-card-front flex flex-col items-center justify-center text-center p-8"
          style={{
            background: "linear-gradient(135deg, #1a0a0a 0%, #3d1515 30%, #6b2020 60%, #3d1515 100%)",
            border: "2px solid #d4af37",
          }}
        >
          {/* Decorative corners */}
          <div className="absolute top-4 left-4 text-3xl opacity-60">🌹</div>
          <div className="absolute top-4 right-4 text-3xl opacity-60">🌹</div>
          <div className="absolute bottom-4 left-4 text-3xl opacity-60">🌹</div>
          <div className="absolute bottom-4 right-4 text-3xl opacity-60">🌹</div>

          <div className="animate-fade-in-scale">
            <p className="text-xs tracking-[0.4em] text-amber-300 mb-4 font-myanmar">မင်္ဂလာဖိတ်ကြားလွှာ</p>
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mb-6" />
            <h1 className="font-script text-5xl text-amber-200 mb-2 leading-tight">{data.groomName}</h1>
            <p className="text-amber-400 text-2xl mb-2 font-script">&amp;</p>
            <h1 className="font-script text-5xl text-amber-200 mb-6 leading-tight">{data.brideName}</h1>
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mb-6" />
            <p className="text-amber-300 font-myanmar text-sm mb-2">တို့၏ မင်္ဂလာဆောင် ဖိတ်ကြားလွှာ</p>
            <p className="text-amber-200/70 text-xs font-myanmar mt-4">✨ ထိပြီး ဖွင့်ကြည့်ပါ ✨</p>
          </div>
        </div>

        {/* Back */}
        <div
          className="flip-card-back overflow-y-auto"
          style={{
            background: "linear-gradient(160deg, #1a0a0a 0%, #3d1515 50%, #1a0a0a 100%)",
            border: "2px solid #d4af37",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-6 text-center">
            <p className="text-xs tracking-[0.3em] text-amber-300 mb-3 font-myanmar">မင်္ဂလာဆောင် ဖိတ်ကြားလွှာ</p>
            <div className="w-12 h-px bg-amber-400 mx-auto mb-4" />

            {data.groomParents && (
              <div className="mb-4 text-amber-100/80 text-sm font-myanmar leading-relaxed">
                <p>{data.groomParents}</p>
                <p className="text-amber-300 font-semibold text-base mt-1">{data.groomName}</p>
                {data.groomTitle && <p className="text-amber-200/60 text-xs mt-1">{data.groomTitle}</p>}
              </div>
            )}

            <p className="text-amber-400 text-2xl my-3 font-script">❤️</p>

            {data.brideParents && (
              <div className="mb-4 text-amber-100/80 text-sm font-myanmar leading-relaxed">
                <p>{data.brideParents}</p>
                <p className="text-amber-300 font-semibold text-base mt-1">{data.brideName}</p>
                {data.brideTitle && <p className="text-amber-200/60 text-xs mt-1">{data.brideTitle}</p>}
              </div>
            )}

            <div className="w-12 h-px bg-amber-400 mx-auto my-4" />

            <p className="text-amber-100/80 text-sm font-myanmar leading-relaxed mb-4">
              {data.invitationText || "တို့၏ မင်္ဂလာဧည့်ခံပွဲသို့ ကြွရောက်ချီးမြှင့်ပေးပါရန် ခင်မင်ရင်းနှီးစွာ ဖိတ်ကြားအပ်ပါသည်။"}
            </p>

            <div className="glass rounded-xl p-4 mb-4 border border-amber-400/30">
              <div className="flex items-center gap-2 text-amber-300 mb-2">
                <Calendar className="w-4 h-4" />
                <span className="font-myanmar text-sm">{data.weddingDate}</span>
              </div>
              <div className="flex items-center gap-2 text-amber-300 mb-2">
                <Clock className="w-4 h-4" />
                <span className="font-myanmar text-sm">{data.weddingTime}</span>
              </div>
              <div className="flex items-start gap-2 text-amber-300">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <div className="text-left">
                  <p className="font-myanmar text-sm font-semibold">{data.venueName}</p>
                  <p className="font-myanmar text-xs text-amber-200/70">{data.venueAddress}</p>
                </div>
              </div>
            </div>

            <button
              onClick={onFlip}
              className="text-amber-300/60 text-xs font-myanmar flex items-center gap-1 mx-auto"
            >
              <ChevronDown className="w-3 h-3" /> ပိတ်ရန်
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Template 2: Moonlight Elegance ───────────────────────────────────────────
function Template2({ data, flipped, onFlip }: { data: InvitationData; flipped: boolean; onFlip: () => void }) {
  return (
    <div className={`flip-card w-full ${flipped ? "flipped" : ""}`} style={{ height: "600px" }} onClick={onFlip}>
      <div className="flip-card-inner">
        <div
          className="flip-card-front flex flex-col items-center justify-center text-center p-8"
          style={{ background: "linear-gradient(160deg, #0a0e1a 0%, #1a2a4a 40%, #0d1b35 100%)" }}
        >
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute rounded-full bg-white"
                style={{
                  width: Math.random() * 3 + 1 + "px",
                  height: Math.random() * 3 + 1 + "px",
                  top: Math.random() * 100 + "%",
                  left: Math.random() * 100 + "%",
                  opacity: Math.random() * 0.8 + 0.2,
                  animation: `sparkle ${Math.random() * 3 + 2}s ease-in-out ${Math.random() * 2}s infinite`,
                }}
              />
            ))}
          </div>

          <div className="relative z-10 animate-fade-in-scale">
            <div className="text-5xl mb-4">🌙</div>
            <p className="text-xs tracking-[0.5em] text-blue-300 mb-4 font-myanmar">မင်္ဂလာဖိတ်ကြားလွှာ</p>
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent mx-auto mb-5" />
            <h1 className="font-display text-4xl font-light text-white mb-2 italic">{data.groomName}</h1>
            <p className="text-blue-300 text-xl mb-2">✦ &amp; ✦</p>
            <h1 className="font-display text-4xl font-light text-white mb-5 italic">{data.brideName}</h1>
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent mx-auto mb-4" />
            <p className="text-blue-200/70 font-myanmar text-sm">တို့၏ မင်္ဂလာဆောင်</p>
            <p className="text-blue-300/50 text-xs font-myanmar mt-4">✦ ထိပြီး ဖွင့်ကြည့်ပါ ✦</p>
          </div>
        </div>

        <div
          className="flip-card-back overflow-y-auto"
          style={{ background: "linear-gradient(160deg, #0a0e1a 0%, #1a2a4a 50%, #0a0e1a 100%)" }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-6 text-center">
            <div className="text-3xl mb-3">🌙</div>
            <p className="text-xs tracking-[0.3em] text-blue-300 mb-3 font-myanmar">မင်္ဂလာဆောင် ဖိတ်ကြားလွှာ</p>
            <div className="w-12 h-px bg-blue-400 mx-auto mb-4" />

            {data.groomParents && (
              <div className="mb-3 text-blue-100/80 text-sm font-myanmar leading-relaxed">
                <p className="text-blue-200/60 text-xs">{data.groomParents}</p>
                <p className="text-white font-semibold">{data.groomName}</p>
                {data.groomTitle && <p className="text-blue-300/60 text-xs">{data.groomTitle}</p>}
              </div>
            )}

            <p className="text-blue-300 text-xl my-3">✦ ❤️ ✦</p>

            {data.brideParents && (
              <div className="mb-3 text-blue-100/80 text-sm font-myanmar leading-relaxed">
                <p className="text-blue-200/60 text-xs">{data.brideParents}</p>
                <p className="text-white font-semibold">{data.brideName}</p>
                {data.brideTitle && <p className="text-blue-300/60 text-xs">{data.brideTitle}</p>}
              </div>
            )}

            <div className="w-12 h-px bg-blue-400 mx-auto my-4" />
            <p className="text-blue-100/70 text-sm font-myanmar leading-relaxed mb-4">
              {data.invitationText || "တို့၏ မင်္ဂလာဧည့်ခံပွဲသို့ ကြွရောက်ချီးမြှင့်ပေးပါရန် ခင်မင်ရင်းနှီးစွာ ဖိတ်ကြားအပ်ပါသည်။"}
            </p>

            <div className="glass-dark rounded-xl p-4 mb-4 border border-blue-400/20">
              <div className="flex items-center gap-2 text-blue-300 mb-2">
                <Calendar className="w-4 h-4" /><span className="font-myanmar text-sm">{data.weddingDate}</span>
              </div>
              <div className="flex items-center gap-2 text-blue-300 mb-2">
                <Clock className="w-4 h-4" /><span className="font-myanmar text-sm">{data.weddingTime}</span>
              </div>
              <div className="flex items-start gap-2 text-blue-300">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <div className="text-left">
                  <p className="font-myanmar text-sm font-semibold text-white">{data.venueName}</p>
                  <p className="font-myanmar text-xs text-blue-200/60">{data.venueAddress}</p>
                </div>
              </div>
            </div>
            <button onClick={onFlip} className="text-blue-300/50 text-xs font-myanmar flex items-center gap-1 mx-auto">
              <ChevronDown className="w-3 h-3" /> ပိတ်ရန်
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Template 3: Golden Blossom ───────────────────────────────────────────────
function Template3({ data, flipped, onFlip }: { data: InvitationData; flipped: boolean; onFlip: () => void }) {
  return (
    <div className={`flip-card w-full ${flipped ? "flipped" : ""}`} style={{ height: "600px" }} onClick={onFlip}>
      <div className="flip-card-inner">
        <div
          className="flip-card-front flex flex-col items-center justify-center text-center p-8"
          style={{ background: "linear-gradient(135deg, #fdf6e3 0%, #fef9f0 40%, #fdf0d5 100%)" }}
        >
          <div className="absolute top-0 left-0 text-6xl opacity-20 -translate-x-4 -translate-y-4">🌸</div>
          <div className="absolute top-0 right-0 text-6xl opacity-20 translate-x-4 -translate-y-4">🌸</div>
          <div className="absolute bottom-0 left-0 text-5xl opacity-15 -translate-x-2 translate-y-2">🌺</div>
          <div className="absolute bottom-0 right-0 text-5xl opacity-15 translate-x-2 translate-y-2">🌺</div>

          <div className="animate-fade-in-scale">
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto mb-2" />
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mb-6" />
            <p className="text-xs tracking-[0.4em] text-amber-700 mb-4 font-myanmar">မင်္ဂလာဖိတ်ကြားလွှာ</p>
            <h1 className="font-script text-5xl gradient-text-gold mb-2">{data.groomName}</h1>
            <p className="text-amber-600 text-2xl my-2">🌸 &amp; 🌸</p>
            <h1 className="font-script text-5xl gradient-text-gold mb-6">{data.brideName}</h1>
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mb-2" />
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto mb-4" />
            <p className="text-amber-700 font-myanmar text-sm">တို့၏ မင်္ဂလာဆောင်</p>
            <p className="text-amber-500/60 text-xs font-myanmar mt-4">🌸 ထိပြီး ဖွင့်ကြည့်ပါ 🌸</p>
          </div>
        </div>

        <div
          className="flip-card-back overflow-y-auto"
          style={{ background: "linear-gradient(160deg, #fdf6e3 0%, #fef9f0 50%, #fdf0d5 100%)" }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-6 text-center">
            <p className="text-xs tracking-[0.3em] text-amber-700 mb-3 font-myanmar">မင်္ဂလာဆောင် ဖိတ်ကြားလွှာ</p>
            <div className="w-12 h-px bg-amber-500 mx-auto mb-4" />

            {data.groomParents && (
              <div className="mb-3 text-amber-900/80 text-sm font-myanmar leading-relaxed">
                <p className="text-amber-700/70 text-xs">{data.groomParents}</p>
                <p className="text-amber-900 font-semibold">{data.groomName}</p>
                {data.groomTitle && <p className="text-amber-600/70 text-xs">{data.groomTitle}</p>}
              </div>
            )}

            <p className="text-amber-500 text-xl my-3">🌸 ❤️ 🌸</p>

            {data.brideParents && (
              <div className="mb-3 text-amber-900/80 text-sm font-myanmar leading-relaxed">
                <p className="text-amber-700/70 text-xs">{data.brideParents}</p>
                <p className="text-amber-900 font-semibold">{data.brideName}</p>
                {data.brideTitle && <p className="text-amber-600/70 text-xs">{data.brideTitle}</p>}
              </div>
            )}

            <div className="w-12 h-px bg-amber-400 mx-auto my-4" />
            <p className="text-amber-800/70 text-sm font-myanmar leading-relaxed mb-4">
              {data.invitationText || "တို့၏ မင်္ဂလာဧည့်ခံပွဲသို့ ကြွရောက်ချီးမြှင့်ပေးပါရန် ခင်မင်ရင်းနှီးစွာ ဖိတ်ကြားအပ်ပါသည်။"}
            </p>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-4">
              <div className="flex items-center gap-2 text-amber-700 mb-2">
                <Calendar className="w-4 h-4" /><span className="font-myanmar text-sm">{data.weddingDate}</span>
              </div>
              <div className="flex items-center gap-2 text-amber-700 mb-2">
                <Clock className="w-4 h-4" /><span className="font-myanmar text-sm">{data.weddingTime}</span>
              </div>
              <div className="flex items-start gap-2 text-amber-700">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <div className="text-left">
                  <p className="font-myanmar text-sm font-semibold">{data.venueName}</p>
                  <p className="font-myanmar text-xs text-amber-600/70">{data.venueAddress}</p>
                </div>
              </div>
            </div>
            <button onClick={onFlip} className="text-amber-500/60 text-xs font-myanmar flex items-center gap-1 mx-auto">
              <ChevronDown className="w-3 h-3" /> ပိတ်ရန်
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Template 4: Lavender Dream ───────────────────────────────────────────────
function Template4({ data, flipped, onFlip }: { data: InvitationData; flipped: boolean; onFlip: () => void }) {
  return (
    <div className={`flip-card w-full ${flipped ? "flipped" : ""}`} style={{ height: "600px" }} onClick={onFlip}>
      <div className="flip-card-inner">
        <div
          className="flip-card-front flex flex-col items-center justify-center text-center p-8"
          style={{ background: "linear-gradient(135deg, #1a0a2e 0%, #2d1b4e 40%, #4a2c7a 70%, #2d1b4e 100%)" }}
        >
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(15)].map((_, i) => (
              <div key={i} className="absolute text-purple-300/20 text-2xl"
                style={{ top: Math.random() * 100 + "%", left: Math.random() * 100 + "%", animation: `float ${Math.random() * 4 + 3}s ease-in-out ${Math.random() * 3}s infinite` }}>
                ✦
              </div>
            ))}
          </div>

          <div className="relative z-10 animate-fade-in-scale">
            <p className="text-xs tracking-[0.5em] text-purple-300 mb-4 font-myanmar">မင်္ဂလာဖိတ်ကြားလွှာ</p>
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-purple-400 to-transparent mx-auto mb-5" />
            <div className="text-4xl mb-3 animate-float">💜</div>
            <h1 className="font-script text-5xl text-purple-200 mb-2">{data.groomName}</h1>
            <p className="text-purple-400 text-xl mb-2">✦ &amp; ✦</p>
            <h1 className="font-script text-5xl text-purple-200 mb-5">{data.brideName}</h1>
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-purple-400 to-transparent mx-auto mb-4" />
            <p className="text-purple-200/70 font-myanmar text-sm">တို့၏ မင်္ဂလာဆောင်</p>
            <p className="text-purple-400/50 text-xs font-myanmar mt-4">💜 ထိပြီး ဖွင့်ကြည့်ပါ 💜</p>
          </div>
        </div>

        <div
          className="flip-card-back overflow-y-auto"
          style={{ background: "linear-gradient(160deg, #1a0a2e 0%, #2d1b4e 50%, #1a0a2e 100%)" }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-6 text-center">
            <div className="text-3xl mb-3">💜</div>
            <p className="text-xs tracking-[0.3em] text-purple-300 mb-3 font-myanmar">မင်္ဂလာဆောင် ဖိတ်ကြားလွှာ</p>
            <div className="w-12 h-px bg-purple-400 mx-auto mb-4" />

            {data.groomParents && (
              <div className="mb-3 text-purple-100/80 text-sm font-myanmar leading-relaxed">
                <p className="text-purple-300/60 text-xs">{data.groomParents}</p>
                <p className="text-white font-semibold">{data.groomName}</p>
                {data.groomTitle && <p className="text-purple-300/60 text-xs">{data.groomTitle}</p>}
              </div>
            )}

            <p className="text-purple-300 text-xl my-3">✦ 💜 ✦</p>

            {data.brideParents && (
              <div className="mb-3 text-purple-100/80 text-sm font-myanmar leading-relaxed">
                <p className="text-purple-300/60 text-xs">{data.brideParents}</p>
                <p className="text-white font-semibold">{data.brideName}</p>
                {data.brideTitle && <p className="text-purple-300/60 text-xs">{data.brideTitle}</p>}
              </div>
            )}

            <div className="w-12 h-px bg-purple-400 mx-auto my-4" />
            <p className="text-purple-100/70 text-sm font-myanmar leading-relaxed mb-4">
              {data.invitationText || "တို့၏ မင်္ဂလာဧည့်ခံပွဲသို့ ကြွရောက်ချီးမြှင့်ပေးပါရန် ခင်မင်ရင်းနှီးစွာ ဖိတ်ကြားအပ်ပါသည်။"}
            </p>

            <div className="glass-dark rounded-xl p-4 mb-4 border border-purple-400/20">
              <div className="flex items-center gap-2 text-purple-300 mb-2">
                <Calendar className="w-4 h-4" /><span className="font-myanmar text-sm">{data.weddingDate}</span>
              </div>
              <div className="flex items-center gap-2 text-purple-300 mb-2">
                <Clock className="w-4 h-4" /><span className="font-myanmar text-sm">{data.weddingTime}</span>
              </div>
              <div className="flex items-start gap-2 text-purple-300">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <div className="text-left">
                  <p className="font-myanmar text-sm font-semibold text-white">{data.venueName}</p>
                  <p className="font-myanmar text-xs text-purple-200/60">{data.venueAddress}</p>
                </div>
              </div>
            </div>
            <button onClick={onFlip} className="text-purple-300/50 text-xs font-myanmar flex items-center gap-1 mx-auto">
              <ChevronDown className="w-3 h-3" /> ပိတ်ရန်
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Template 5: Emerald Romance ──────────────────────────────────────────────
function Template5({ data, flipped, onFlip }: { data: InvitationData; flipped: boolean; onFlip: () => void }) {
  return (
    <div className={`flip-card w-full ${flipped ? "flipped" : ""}`} style={{ height: "600px" }} onClick={onFlip}>
      <div className="flip-card-inner">
        <div
          className="flip-card-front flex flex-col items-center justify-center text-center p-8"
          style={{ background: "linear-gradient(135deg, #0a1f0f 0%, #1a3a20 40%, #0d2e15 100%)", border: "2px solid #b8860b" }}
        >
          <div className="absolute top-3 left-3 text-4xl opacity-40">🌿</div>
          <div className="absolute top-3 right-3 text-4xl opacity-40">🌿</div>
          <div className="absolute bottom-3 left-3 text-4xl opacity-30">🌿</div>
          <div className="absolute bottom-3 right-3 text-4xl opacity-30">🌿</div>

          <div className="animate-fade-in-scale">
            <div className="text-4xl mb-3 animate-float">🌿</div>
            <p className="text-xs tracking-[0.4em] text-emerald-300 mb-4 font-myanmar">မင်္ဂလာဖိတ်ကြားလွှာ</p>
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-yellow-500 to-transparent mx-auto mb-5" />
            <h1 className="font-display text-4xl font-semibold text-emerald-100 mb-2 italic">{data.groomName}</h1>
            <p className="text-yellow-400 text-xl my-2">🌿 &amp; 🌿</p>
            <h1 className="font-display text-4xl font-semibold text-emerald-100 mb-5 italic">{data.brideName}</h1>
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-yellow-500 to-transparent mx-auto mb-4" />
            <p className="text-emerald-200/70 font-myanmar text-sm">တို့၏ မင်္ဂလာဆောင်</p>
            <p className="text-emerald-400/50 text-xs font-myanmar mt-4">🌿 ထိပြီး ဖွင့်ကြည့်ပါ 🌿</p>
          </div>
        </div>

        <div
          className="flip-card-back overflow-y-auto"
          style={{ background: "linear-gradient(160deg, #0a1f0f 0%, #1a3a20 50%, #0a1f0f 100%)", border: "2px solid #b8860b" }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-6 text-center">
            <div className="text-3xl mb-3">🌿</div>
            <p className="text-xs tracking-[0.3em] text-emerald-300 mb-3 font-myanmar">မင်္ဂလာဆောင် ဖိတ်ကြားလွှာ</p>
            <div className="w-12 h-px bg-yellow-500 mx-auto mb-4" />

            {data.groomParents && (
              <div className="mb-3 text-emerald-100/80 text-sm font-myanmar leading-relaxed">
                <p className="text-emerald-300/60 text-xs">{data.groomParents}</p>
                <p className="text-white font-semibold">{data.groomName}</p>
                {data.groomTitle && <p className="text-emerald-300/60 text-xs">{data.groomTitle}</p>}
              </div>
            )}

            <p className="text-yellow-400 text-xl my-3">🌿 ❤️ 🌿</p>

            {data.brideParents && (
              <div className="mb-3 text-emerald-100/80 text-sm font-myanmar leading-relaxed">
                <p className="text-emerald-300/60 text-xs">{data.brideParents}</p>
                <p className="text-white font-semibold">{data.brideName}</p>
                {data.brideTitle && <p className="text-emerald-300/60 text-xs">{data.brideTitle}</p>}
              </div>
            )}

            <div className="w-12 h-px bg-yellow-500 mx-auto my-4" />
            <p className="text-emerald-100/70 text-sm font-myanmar leading-relaxed mb-4">
              {data.invitationText || "တို့၏ မင်္ဂလာဧည့်ခံပွဲသို့ ကြွရောက်ချီးမြှင့်ပေးပါရန် ခင်မင်ရင်းနှီးစွာ ဖိတ်ကြားအပ်ပါသည်။"}
            </p>

            <div className="glass-dark rounded-xl p-4 mb-4 border border-yellow-500/20">
              <div className="flex items-center gap-2 text-emerald-300 mb-2">
                <Calendar className="w-4 h-4" /><span className="font-myanmar text-sm">{data.weddingDate}</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-300 mb-2">
                <Clock className="w-4 h-4" /><span className="font-myanmar text-sm">{data.weddingTime}</span>
              </div>
              <div className="flex items-start gap-2 text-emerald-300">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <div className="text-left">
                  <p className="font-myanmar text-sm font-semibold text-white">{data.venueName}</p>
                  <p className="font-myanmar text-xs text-emerald-200/60">{data.venueAddress}</p>
                </div>
              </div>
            </div>
            <button onClick={onFlip} className="text-emerald-300/50 text-xs font-myanmar flex items-center gap-1 mx-auto">
              <ChevronDown className="w-3 h-3" /> ပိတ်ရန်
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Main InvitationCard ──────────────────────────────────────────────────────
export default function InvitationCard({ data, preview = false, onFlip }: InvitationCardProps) {
  const [flipped, setFlipped] = useState(false);

  const handleFlip = () => {
    const next = !flipped;
    setFlipped(next);
    onFlip?.(next);
  };

  const props = { data, flipped, onFlip: handleFlip };

  switch (data.templateId) {
    case "template2": return <Template2 {...props} />;
    case "template3": return <Template3 {...props} />;
    case "template4": return <Template4 {...props} />;
    case "template5": return <Template5 {...props} />;
    default: return <Template1 {...props} />;
  }
}
