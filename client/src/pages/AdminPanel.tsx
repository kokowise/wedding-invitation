import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import {
  LayoutDashboard, ShoppingBag, Users, QrCode, Settings,
  CheckCircle, XCircle, Clock, Eye, ChevronRight,
  Phone, MessageSquare, Calendar, MapPin, User,
  TrendingUp, Heart, Star, LogOut
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { getLoginUrl } from "@/const";

type AdminTab = "dashboard" | "orders" | "guests" | "invitations";

const STATUS_COLORS = {
  pending: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
  approved: "bg-green-500/20 text-green-300 border-green-500/30",
  rejected: "bg-red-500/20 text-red-300 border-red-500/30",
  completed: "bg-blue-500/20 text-blue-300 border-blue-500/30",
};

const STATUS_LABELS: Record<string, string> = {
  pending: "Pending",
  approved: "Approved",
  rejected: "Rejected",
  completed: "Completed",
};

export default function AdminPanel() {
  const { user, loading, isAuthenticated, logout } = useAuth();
  const [tab, setTab] = useState<AdminTab>("dashboard");
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [orderNote, setOrderNote] = useState("");
  const [orderPrice, setOrderPrice] = useState("");

  const { data: orders = [], refetch: refetchOrders } = trpc.order.adminList.useQuery(undefined, {
    enabled: isAuthenticated && user?.role === "admin",
  });
  const { data: rsvpList = [] } = trpc.rsvp.adminList.useQuery(undefined, {
    enabled: isAuthenticated && user?.role === "admin",
  });
  const { data: invitations = [] } = trpc.invitation.adminList.useQuery(undefined, {
    enabled: isAuthenticated && user?.role === "admin",
  });

  const updateStatus = trpc.order.adminUpdateStatus.useMutation({
    onSuccess: () => { toast.success("Status updated!"); refetchOrders(); setSelectedOrder(null); },
    onError: (e) => toast.error(e.message),
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center"
        style={{ background: "linear-gradient(135deg, #0a0a0a, #1a0a0a)" }}>
        <div className="text-amber-300 font-myanmar animate-pulse">Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center"
        style={{ background: "linear-gradient(135deg, #0a0a0a, #1a0a0a)" }}>
        <div className="text-center">
          <div className="text-5xl mb-4">🔐</div>
          <h2 className="text-amber-200 font-display text-2xl mb-3">Admin Login</h2>
          <p className="text-amber-300/60 font-myanmar text-sm mb-6">Admin Panel ဝင်ရောက်ရန် Login လုပ်ပါ</p>
          <Button onClick={() => window.location.href = getLoginUrl()}
            style={{ background: "linear-gradient(135deg, #c0392b, #e74c3c)" }}
            className="font-myanmar">
            Login ဝင်ရောက်မည်
          </Button>
        </div>
      </div>
    );
  }

  if (user?.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center"
        style={{ background: "linear-gradient(135deg, #0a0a0a, #1a0a0a)" }}>
        <div className="text-center">
          <div className="text-5xl mb-4">🚫</div>
          <p className="text-amber-300 font-myanmar">Admin access required</p>
        </div>
      </div>
    );
  }

  const pendingOrders = orders.filter((o) => o.status === "pending");
  const approvedOrders = orders.filter((o) => o.status === "approved");
  const attendingGuests = rsvpList.filter((r) => r.attending);
  const totalGuests = attendingGuests.reduce((sum, r) => sum + (r.numberOfGuests || 1), 0);

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(160deg, #0a0505 0%, #1a0a0a 100%)" }}>
      {/* Top Bar */}
      <div className="sticky top-0 z-40 border-b border-amber-400/10"
        style={{ background: "rgba(10,5,5,0.95)", backdropFilter: "blur(12px)" }}>
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-red-400" />
            <span className="text-amber-200 font-display font-semibold">Wedding Admin</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-amber-300/60 text-sm font-myanmar">{user.name}</span>
            <button onClick={() => logout()} className="text-amber-300/40 hover:text-amber-300 transition-colors">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Nav Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
          {[
            { id: "dashboard", icon: LayoutDashboard, label: "Dashboard" },
            { id: "orders", icon: ShoppingBag, label: `Orders (${orders.length})` },
            { id: "guests", icon: Users, label: `Guests (${rsvpList.length})` },
            { id: "invitations", icon: Heart, label: `Invitations (${invitations.length})` },
          ].map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setTab(id as AdminTab)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                tab === id
                  ? "text-white"
                  : "text-amber-300/60 hover:text-amber-300 hover:bg-white/5"
              }`}
              style={tab === id ? { background: "linear-gradient(135deg, #c0392b, #e74c3c)" } : {}}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>

        {/* Dashboard */}
        {tab === "dashboard" && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Total Orders", value: orders.length, icon: ShoppingBag, color: "#c0392b" },
                { label: "Pending", value: pendingOrders.length, icon: Clock, color: "#f39c12" },
                { label: "Approved", value: approvedOrders.length, icon: CheckCircle, color: "#27ae60" },
                { label: "Total Guests", value: totalGuests, icon: Users, color: "#9b59b6" },
              ].map(({ label, value, icon: Icon, color }) => (
                <div key={label} className="rounded-2xl p-4 border border-white/10"
                  style={{ background: "rgba(255,255,255,0.03)" }}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                      style={{ background: `${color}20` }}>
                      <Icon className="w-4 h-4" style={{ color }} />
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-white">{value}</p>
                  <p className="text-amber-300/50 text-xs mt-1">{label}</p>
                </div>
              ))}
            </div>

            {/* Recent Orders */}
            <div className="rounded-2xl border border-white/10 overflow-hidden"
              style={{ background: "rgba(255,255,255,0.03)" }}>
              <div className="p-4 border-b border-white/10">
                <h3 className="text-amber-200 font-semibold">Recent Orders</h3>
              </div>
              <div className="divide-y divide-white/5">
                {orders.slice(0, 5).map((order) => (
                  <div key={order.id} className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors">
                    <div>
                      <p className="text-white font-medium font-myanmar">{order.customerName}</p>
                      <p className="text-amber-300/50 text-xs font-myanmar">{order.templateId} • {order.packageType}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2 py-1 rounded-full border ${STATUS_COLORS[order.status as keyof typeof STATUS_COLORS]}`}>
                        {STATUS_LABELS[order.status]}
                      </span>
                      <button onClick={() => { setSelectedOrder(order); setOrderNote(order.adminNote || ""); setOrderPrice(order.price?.toString() || ""); }}
                        className="text-amber-300/40 hover:text-amber-300">
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
                {orders.length === 0 && (
                  <div className="p-8 text-center text-amber-300/40 font-myanmar">
                    Orders မရှိသေးပါ
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Orders */}
        {tab === "orders" && (
          <div className="space-y-3">
            {orders.map((order) => (
              <div key={order.id} className="rounded-2xl border border-white/10 p-4 hover:border-amber-400/20 transition-all"
                style={{ background: "rgba(255,255,255,0.03)" }}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-xs px-2 py-0.5 rounded-full border ${STATUS_COLORS[order.status as keyof typeof STATUS_COLORS]}`}>
                        {STATUS_LABELS[order.status]}
                      </span>
                      <span className="text-amber-300/40 text-xs">#{order.id}</span>
                    </div>
                    <p className="text-white font-semibold font-myanmar">{order.customerName}</p>
                    <div className="flex items-center gap-4 mt-1">
                      <span className="text-amber-300/60 text-xs flex items-center gap-1">
                        <Phone className="w-3 h-3" />{order.customerPhone}
                      </span>
                      {order.customerViber && (
                        <span className="text-blue-300/60 text-xs">Viber: {order.customerViber}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-amber-300/50 text-xs">Template: {order.templateId}</span>
                      {order.groomName && order.brideName && (
                        <span className="text-amber-300/50 text-xs font-myanmar">{order.groomName} & {order.brideName}</span>
                      )}
                    </div>
                    {order.price && (
                      <p className="text-amber-400 text-sm font-semibold mt-1">{Number(order.price).toLocaleString()} {order.currency}</p>
                    )}
                  </div>
                  <button
                    onClick={() => { setSelectedOrder(order); setOrderNote(order.adminNote || ""); setOrderPrice(order.price?.toString() || ""); }}
                    className="ml-3 px-3 py-1.5 rounded-xl text-xs font-medium text-amber-300 border border-amber-400/20 hover:bg-amber-400/10 transition-all"
                  >
                    Manage
                  </button>
                </div>
              </div>
            ))}
            {orders.length === 0 && (
              <div className="text-center py-16 text-amber-300/40 font-myanmar">
                <ShoppingBag className="w-12 h-12 mx-auto mb-3 opacity-30" />
                Orders မရှိသေးပါ
              </div>
            )}
          </div>
        )}

        {/* Guests / RSVP */}
        {tab === "guests" && (
          <div className="space-y-4">
            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="rounded-xl p-3 text-center border border-green-500/20 bg-green-500/5">
                <p className="text-2xl font-bold text-green-400">{attendingGuests.length}</p>
                <p className="text-green-300/60 text-xs font-myanmar">တက်ရောက်မည်</p>
              </div>
              <div className="rounded-xl p-3 text-center border border-red-500/20 bg-red-500/5">
                <p className="text-2xl font-bold text-red-400">{rsvpList.filter(r => !r.attending).length}</p>
                <p className="text-red-300/60 text-xs font-myanmar">မတက်ရောက်နိုင်</p>
              </div>
              <div className="rounded-xl p-3 text-center border border-amber-500/20 bg-amber-500/5">
                <p className="text-2xl font-bold text-amber-400">{totalGuests}</p>
                <p className="text-amber-300/60 text-xs font-myanmar">စုစုပေါင်း ဦးရေ</p>
              </div>
            </div>

            {rsvpList.map((rsvp) => (
              <div key={rsvp.id} className="rounded-2xl border border-white/10 p-4"
                style={{ background: "rgba(255,255,255,0.03)" }}>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      {rsvp.attending
                        ? <CheckCircle className="w-4 h-4 text-green-400" />
                        : <XCircle className="w-4 h-4 text-red-400" />}
                      <p className="text-white font-semibold font-myanmar">{rsvp.guestName}</p>
                    </div>
                    {rsvp.guestPhone && (
                      <p className="text-amber-300/50 text-xs flex items-center gap-1">
                        <Phone className="w-3 h-3" />{rsvp.guestPhone}
                      </p>
                    )}
                    {rsvp.attending && (
                      <p className="text-amber-300/60 text-xs mt-1 font-myanmar">
                        ဦးရေ: {rsvp.numberOfGuests} ဦး
                      </p>
                    )}
                    {rsvp.message && (
                      <p className="text-amber-200/60 text-xs mt-2 italic font-myanmar">"{rsvp.message}"</p>
                    )}
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${rsvp.attending ? "bg-green-500/20 text-green-300" : "bg-red-500/20 text-red-300"}`}>
                    {rsvp.attending ? "တက်ရောက်မည်" : "မတက်ရောက်နိုင်"}
                  </span>
                </div>
              </div>
            ))}
            {rsvpList.length === 0 && (
              <div className="text-center py-16 text-amber-300/40 font-myanmar">
                <Users className="w-12 h-12 mx-auto mb-3 opacity-30" />
                RSVP မရှိသေးပါ
              </div>
            )}
          </div>
        )}

        {/* Invitations */}
        {tab === "invitations" && (
          <div className="space-y-3">
            {invitations.map((inv) => (
              <div key={inv.id} className="rounded-2xl border border-white/10 p-4 hover:border-amber-400/20 transition-all"
                style={{ background: "rgba(255,255,255,0.03)" }}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-white font-semibold font-myanmar">{inv.groomName} & {inv.brideName}</p>
                    <p className="text-amber-300/50 text-xs mt-1">{inv.templateId} • {inv.themeColor}</p>
                    <p className="text-amber-300/40 text-xs mt-1 font-myanmar">{inv.weddingDate} • {inv.venueName}</p>
                    <p className="text-amber-300/30 text-xs mt-1 font-mono">/invite/{inv.slug}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className={`text-xs px-2 py-1 rounded-full ${inv.isPublished ? "bg-green-500/20 text-green-300" : "bg-yellow-500/20 text-yellow-300"}`}>
                      {inv.isPublished ? "Published" : "Draft"}
                    </span>
                    <a href={`/invite/${inv.slug}`} target="_blank" rel="noopener noreferrer"
                      className="text-amber-300/40 hover:text-amber-300 transition-colors">
                      <Eye className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
            {invitations.length === 0 && (
              <div className="text-center py-16 text-amber-300/40 font-myanmar">
                <Heart className="w-12 h-12 mx-auto mb-3 opacity-30" />
                Invitations မရှိသေးပါ
              </div>
            )}
          </div>
        )}
      </div>

      {/* Order Detail Dialog */}
      <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
        <DialogContent className="max-w-md" style={{ background: "#1a0a0a", border: "1px solid rgba(212,175,55,0.2)" }}>
          <DialogHeader>
            <DialogTitle className="text-amber-200 font-myanmar">Order #{selectedOrder?.id}</DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-amber-300/60 font-myanmar">Customer</span>
                  <span className="text-white font-myanmar">{selectedOrder.customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-amber-300/60">Phone</span>
                  <span className="text-white">{selectedOrder.customerPhone}</span>
                </div>
                {selectedOrder.customerViber && (
                  <div className="flex justify-between">
                    <span className="text-amber-300/60">Viber</span>
                    <span className="text-white">{selectedOrder.customerViber}</span>
                  </div>
                )}
                {selectedOrder.customerTelegram && (
                  <div className="flex justify-between">
                    <span className="text-amber-300/60">Telegram</span>
                    <span className="text-white">{selectedOrder.customerTelegram}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-amber-300/60">Template</span>
                  <span className="text-white">{selectedOrder.templateId}</span>
                </div>
                {selectedOrder.groomName && (
                  <div className="flex justify-between">
                    <span className="text-amber-300/60 font-myanmar">Couple</span>
                    <span className="text-white font-myanmar">{selectedOrder.groomName} & {selectedOrder.brideName}</span>
                  </div>
                )}
                {selectedOrder.specialRequests && (
                  <div>
                    <span className="text-amber-300/60 text-xs">Special Requests:</span>
                    <p className="text-white/80 text-xs mt-1 font-myanmar">{selectedOrder.specialRequests}</p>
                  </div>
                )}
              </div>

              <div>
                <Label className="text-amber-200/80 text-xs">Price (MMK)</Label>
                <Input value={orderPrice} onChange={(e) => setOrderPrice(e.target.value)}
                  className="mt-1 bg-white/5 border-amber-400/20 text-amber-100"
                  placeholder="e.g. 50000" />
              </div>

              <div>
                <Label className="text-amber-200/80 text-xs font-myanmar">Admin Note</Label>
                <Textarea value={orderNote} onChange={(e) => setOrderNote(e.target.value)}
                  className="mt-1 bg-white/5 border-amber-400/20 text-amber-100 font-myanmar text-sm"
                  placeholder="Admin မှ မှတ်ချက်..." rows={2} />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <Button
                  onClick={() => updateStatus.mutate({ id: selectedOrder.id, status: "approved", adminNote: orderNote, price: orderPrice ? parseFloat(orderPrice) : undefined })}
                  disabled={updateStatus.isPending}
                  className="bg-green-600 hover:bg-green-700 text-white font-myanmar"
                >
                  <CheckCircle className="w-4 h-4 mr-1" /> Approve
                </Button>
                <Button
                  onClick={() => updateStatus.mutate({ id: selectedOrder.id, status: "rejected", adminNote: orderNote })}
                  disabled={updateStatus.isPending}
                  variant="destructive"
                  className="font-myanmar"
                >
                  <XCircle className="w-4 h-4 mr-1" /> Reject
                </Button>
              </div>
              <Button
                onClick={() => updateStatus.mutate({ id: selectedOrder.id, status: "completed", adminNote: orderNote })}
                disabled={updateStatus.isPending}
                className="w-full font-myanmar"
                style={{ background: "linear-gradient(135deg, #c0392b, #e74c3c)" }}
              >
                Mark as Completed
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
