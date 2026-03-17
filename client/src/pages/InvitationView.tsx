import { useState, useEffect } from "react";
import { useParams } from "wouter";
import { MapPin, Navigation, ChevronDown } from "lucide-react";
import { trpc } from "@/lib/trpc";
import HeartRain from "@/components/HeartRain";
import InvitationCard from "@/components/InvitationCard";
import MusicPlayer from "@/components/MusicPlayer";
import RSVPForm from "@/components/RSVPForm";
import ImageSlideshow from "@/components/ImageSlideshow";
import { MapView } from "@/components/Map";

export default function InvitationView() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;
  const [flipped, setFlipped] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [currentPhoto, setCurrentPhoto] = useState(0);

  const { data: inv, isLoading, error } = trpc.invitation.getBySlug.useQuery(
    { slug: slug || "" },
    { enabled: !!slug }
  );

  useEffect(() => {
    if (!inv?.photos?.length) return;
    const interval = setInterval(() => {
      setCurrentPhoto((p) => (p + 1) % (inv.photos?.length || 1));
    }, 3500);
    return () => clearInterval(interval);
  }, [inv?.photos]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center"
        style={{ background: "linear-gradient(135deg, #1a0a0a, #3d1515)" }}>
        <div className="text-center animate-fade-in-scale">
          <div className="text-5xl mb-4 animate-float">💍</div>
          <p className="text-amber-300 font-myanmar">Loading...</p>
        </div>
      </div>
    );
  }

  if (error || !inv) {
    return (
      <div className="min-h-screen flex items-center justify-center"
        style={{ background: "linear-gradient(135deg, #1a0a0a, #3d1515)" }}>
        <div className="text-center">
          <div className="text-5xl mb-4">💔</div>
          <p className="text-amber-300 font-myanmar">ဖိတ်ကြားလွှာ မတွေ့ပါ</p>
        </div>
      </div>
    );
  }

  const isDark = ["template1", "template2", "template4", "template5"].includes(inv.templateId);
  const bgStyle = isDark
    ? { background: "linear-gradient(160deg, #0d0505 0%, #1a0a0a 40%, #0d0505 100%)" }
    : { background: "linear-gradient(160deg, #fdf6e3 0%, #fef9f0 100%)" };

  const photos = (inv.photos as string[]) || [];

  return (
    <div className="min-h-screen relative" style={bgStyle}>
      {/* Heart Rain */}
      <HeartRain
        emoji={inv.emoji || "❤️"}
        style={(inv.animationStyle as any) || "hearts"}
        speed={(inv.animationSpeed as any) || "medium"}
        density={(inv.animationDensity as any) || "medium"}
      />

      {/* Music Player */}
      {inv.musicUrl && (
        <MusicPlayer musicUrl={inv.musicUrl} musicName={inv.musicName || undefined} autoPlay compact />
      )}

      <div className="relative z-10 max-w-md mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in-up">
          <p className={`text-xs tracking-[0.5em] mb-2 font-myanmar ${isDark ? "text-amber-300/60" : "text-amber-700/60"}`}>
            Digital Wedding Invitation
          </p>
          <h1 className={`font-script text-4xl mb-1 ${isDark ? "text-amber-200" : "text-amber-800"}`}>
            {inv.groomName}
          </h1>
          <p className={`text-2xl my-1 ${isDark ? "text-amber-400" : "text-amber-600"}`}>&amp;</p>
          <h1 className={`font-script text-4xl ${isDark ? "text-amber-200" : "text-amber-800"}`}>
            {inv.brideName}
          </h1>
          <p className={`font-myanmar text-sm mt-3 ${isDark ? "text-amber-300/70" : "text-amber-700"}`}>
            တို့၏ မင်္ဂလာဆောင် ဖိတ်ကြားလွှာ
          </p>
        </div>

        {/* Flip Card */}
        <div className="mb-8 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <InvitationCard
            data={{
              templateId: inv.templateId,
              groomName: inv.groomName,
              brideName: inv.brideName,
              groomParents: inv.groomParents || undefined,
              brideParents: inv.brideParents || undefined,
              groomTitle: inv.groomTitle || undefined,
              brideTitle: inv.brideTitle || undefined,
              weddingDate: inv.weddingDate,
              weddingTime: inv.weddingTime,
              venueName: inv.venueName,
              venueAddress: inv.venueAddress,
              venueMapUrl: inv.venueMapUrl || undefined,
              emoji: inv.emoji || undefined,
              invitationText: inv.invitationText || undefined,
            }}
            onFlip={setFlipped}
          />
          {!flipped && (
            <p className={`text-center text-xs mt-3 font-myanmar ${isDark ? "text-amber-300/40" : "text-amber-600/40"}`}>
              ☝️ ထိပြီး ဖိတ်စာ ဖွင့်ကြည့်ပါ
            </p>
          )}
        </div>

        {/* Wedding Details */}
        <div className="mb-8 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          <div className={`rounded-2xl p-5 border ${isDark ? "glass border-amber-400/20" : "bg-amber-50 border-amber-200"}`}>
            <h2 className={`font-display text-lg font-semibold text-center mb-4 ${isDark ? "text-amber-200" : "text-amber-800"}`}>
              Wedding Details
            </h2>
            <div className="space-y-3">
              <div className={`flex items-center gap-3 ${isDark ? "text-amber-300" : "text-amber-700"}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${isDark ? "bg-amber-600/20" : "bg-amber-100"}`}>
                  📅
                </div>
                <div>
                  <p className={`text-xs ${isDark ? "text-amber-300/60" : "text-amber-600/60"} font-myanmar`}>ရက်စွဲ</p>
                  <p className="font-myanmar font-semibold">{inv.weddingDate}</p>
                </div>
              </div>
              <div className={`flex items-center gap-3 ${isDark ? "text-amber-300" : "text-amber-700"}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${isDark ? "bg-amber-600/20" : "bg-amber-100"}`}>
                  🕐
                </div>
                <div>
                  <p className={`text-xs ${isDark ? "text-amber-300/60" : "text-amber-600/60"} font-myanmar`}>အချိန်</p>
                  <p className="font-myanmar font-semibold">{inv.weddingTime}</p>
                </div>
              </div>
              <div className={`flex items-start gap-3 ${isDark ? "text-amber-300" : "text-amber-700"}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${isDark ? "bg-amber-600/20" : "bg-amber-100"}`}>
                  📍
                </div>
                <div>
                  <p className={`text-xs ${isDark ? "text-amber-300/60" : "text-amber-600/60"} font-myanmar`}>နေရာ</p>
                  <p className="font-myanmar font-semibold">{inv.venueName}</p>
                  <p className={`font-myanmar text-sm ${isDark ? "text-amber-300/60" : "text-amber-600/70"}`}>{inv.venueAddress}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Photo Slideshow */}
        {photos.length > 0 && (
          <div className="mb-8 animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
            <h2 className={`font-display text-lg font-semibold text-center mb-4 ${isDark ? "text-amber-200" : "text-amber-800"}`}>
              Pre-Wedding Photos
            </h2>
            <ImageSlideshow images={photos} autoPlay interval={5000} />
          </div>
        )}

        {/* Map Button */}
        <div className="mb-8 animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
          <button
            onClick={() => setShowMap(!showMap)}
            className="w-full py-4 rounded-2xl flex items-center justify-center gap-3 font-myanmar font-semibold transition-all hover:scale-[1.02] active:scale-[0.98]"
            style={{ background: "linear-gradient(135deg, #c0392b, #e74c3c)", color: "white" }}
          >
            <MapPin className="w-5 h-5" />
            မြေပုံကြည့်ရန်
            <ChevronDown className={`w-4 h-4 transition-transform ${showMap ? "rotate-180" : ""}`} />
          </button>

          {showMap && (
            <div className="mt-3 rounded-2xl overflow-hidden" style={{ height: "300px" }}>
              <MapView
                onMapReady={(map) => {
                  const lat = parseFloat(String(inv.venueMapLat) || "16.8409");
                  const lng = parseFloat(String(inv.venueMapLng) || "96.1735");
                  const center = { lat, lng };
                  map.setCenter(center);
                  map.setZoom(15);
                  new google.maps.Marker({
                    position: center,
                    map,
                    title: inv.venueName,
                    icon: { url: "https://maps.google.com/mapfiles/ms/icons/red-dot.png" },
                  });
                }}
              />
            </div>
          )}

          {inv.venueMapUrl && (
            <a
              href={inv.venueMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-center gap-2 mt-3 py-2 rounded-xl border font-myanmar text-sm transition-all ${
                isDark ? "border-amber-400/20 text-amber-300 hover:bg-amber-400/10" : "border-amber-300 text-amber-700 hover:bg-amber-50"
              }`}
            >
              <Navigation className="w-4 h-4" />
              Google Maps တွင် ဖွင့်ကြည့်ရန်
            </a>
          )}
        </div>

        {/* Invitation Message */}
        <div className="mb-8 text-center animate-fade-in-up" style={{ animationDelay: "0.7s" }}>
          <div className={`rounded-2xl p-6 border ${isDark ? "glass border-amber-400/20" : "bg-amber-50 border-amber-200"}`}>
            <p className={`font-myanmar text-sm leading-relaxed ${isDark ? "text-amber-200/80" : "text-amber-800"}`}>
              ဆက်ဆက် ကြွရောက်ချီးမြင့်ပေးပါရန် လေးမြတ်စွာ ဖိတ်ကြားအပ်ပါသည်။
            </p>
            <div className={`mt-3 text-2xl`}>{inv.emoji || "❤️"}</div>
          </div>
        </div>

        {/* RSVP */}
        <div className="mb-8 animate-fade-in-up" style={{ animationDelay: "0.8s" }}>
          <div className={`rounded-2xl p-5 border ${isDark ? "glass border-amber-400/20" : "bg-white border-amber-200 shadow-sm"}`}>
            <RSVPForm
              invitationId={inv.id}
              groomName={inv.groomName}
              brideName={inv.brideName}
              themeColor={inv.themeColor || "rose"}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="text-center pb-20 animate-fade-in-up" style={{ animationDelay: "0.9s" }}>
          <div className={`text-3xl mb-3`}>{inv.emoji || "❤️"}</div>
          <p className={`font-script text-2xl mb-1 ${isDark ? "text-amber-300" : "text-amber-700"}`}>
            {inv.groomName} & {inv.brideName}
          </p>
          <p className={`font-myanmar text-xs ${isDark ? "text-amber-300/40" : "text-amber-600/40"}`}>
            Myanmar Digital Wedding Invitation
          </p>
        </div>
      </div>
    </div>
  );
}
