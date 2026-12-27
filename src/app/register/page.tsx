"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { UtensilsCrossed, ArrowLeft, CheckCircle2 } from "lucide-react";
import { normalizeIndianPhoneE164 } from "@/lib/phone";
import { isValidEmail, isValidGstin } from "@/lib/validators/common";

interface OtpState {
  sent: boolean;
  verified: boolean;
  code: string;
  loading: boolean;
  message: string | null;
  error: string | null;
}

const INITIAL_OTP: OtpState = {
  sent: false,
  verified: false,
  code: "",
  loading: false,
  message: null,
  error: null,
};

export default function RegisterPage() {
  const router = useRouter();
  const [restaurantName, setRestaurantName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [gstNumber, setGstNumber] = useState("");
  const [emailOtp, setEmailOtp] = useState<OtpState>(INITIAL_OTP);
  const [phoneOtp, setPhoneOtp] = useState<OtpState>(INITIAL_OTP);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function sendOtp(channel: "EMAIL" | "PHONE") {
    const target = channel === "EMAIL" ? email : phone;
    const setOtp = channel === "EMAIL" ? setEmailOtp : setPhoneOtp;

    if (channel === "EMAIL" && !isValidEmail(target)) {
      setOtp({ ...INITIAL_OTP, error: "Enter a valid email first." });
      return;
    }
    if (channel === "PHONE" && !normalizeIndianPhoneE164(target)) {
      setOtp({ ...INITIAL_OTP, error: "Enter a valid 10-digit Indian mobile first." });
      return;
    }

    setOtp((prev) => ({ ...prev, loading: true, error: null, message: null }));
    try {
      const res = await fetch("/api/auth/verify/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ channel, target }),
      });
      const data = await res.json();
      if (!res.ok) {
        setOtp((prev) => ({ ...prev, loading: false, error: data.error || "Failed to send OTP" }));
        return;
      }
      const deliveryNote =
        data.delivery === "mock"
          ? data.devCode
            ? `Dev OTP: ${data.devCode}`
            : "OTP logged (configure RESEND_API_KEY / Meta WhatsApp for live SMS/email)."
          : `6-digit OTP sent to ${data.target}`;
      setOtp((prev) => ({
        ...prev,
        loading: false,
        sent: true,
        message: deliveryNote,
      }));
    } catch {
      setOtp((prev) => ({ ...prev, loading: false, error: "Network error sending OTP." }));
    }
  }

  async function checkOtp(channel: "EMAIL" | "PHONE") {
    const target = channel === "EMAIL" ? email : phone;
    const otp = channel === "EMAIL" ? emailOtp : phoneOtp;
    const setOtp = channel === "EMAIL" ? setEmailOtp : setPhoneOtp;

    if (!/^\d{6}$/.test(otp.code.trim())) {
      setOtp((prev) => ({ ...prev, error: "Enter the 6-digit code." }));
      return;
    }

    setOtp((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const res = await fetch("/api/auth/verify/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ channel, target, code: otp.code.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        setOtp((prev) => ({ ...prev, loading: false, error: data.error || "Invalid code" }));
        return;
      }
      setOtp((prev) => ({
        ...prev,
        loading: false,
        verified: true,
        message: "Verified successfully",
      }));
    } catch {
      setOtp((prev) => ({ ...prev, loading: false, error: "Network error verifying OTP." }));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!isValidEmail(email)) {
      setError("Enter a valid email address (e.g. owner@restaurant.in)");
      return;
    }
    if (phone.trim() && !normalizeIndianPhoneE164(phone)) {
      setError("Enter a valid 10-digit Indian mobile number (starts with 6–9)");
      return;
    }
    if (!isValidGstin(gstNumber)) {
      setError("Enter a valid 15-character GSTIN (e.g. 22AAAAA0000A1Z5)");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          restaurantName,
          ownerName,
          email,
          password,
          phone: phone || undefined,
          address: address || undefined,
          gstNumber: gstNumber || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not create restaurant account");
        return;
      }
      router.push("/dashboard/menu");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-orange-50 px-6 py-10">
      <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-indigo-900/5">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-indigo-600"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Home
        </Link>

        <div className="mt-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white">
            <UtensilsCrossed className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900">Register Your Restaurant</h1>
            <p className="text-xs text-slate-500">
              Create your isolated POS, QR Menu &amp; WhatsApp CRM in 30 seconds.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700">Cafe / Restaurant Name</label>
              <input
                type="text"
                required
                value={restaurantName}
                onChange={(e) => setRestaurantName(e.target.value)}
                placeholder="e.g. Spice Garden Cafe"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">Owner Full Name</label>
              <input
                type="text"
                required
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                placeholder="e.g. Rohan Mehta"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Email + OTP Verification */}
          <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-700">Work Email</label>
              {emailOtp.verified && (
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Verified
                </span>
              )}
            </div>
            <div className="mt-1 flex gap-2">
              <input
                type="email"
                required
                value={email}
                disabled={emailOtp.verified}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailOtp.sent) setEmailOtp(INITIAL_OTP);
                }}
                placeholder="owner@spicegarden.in"
                className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500 disabled:bg-slate-100"
              />
              {!emailOtp.verified && (
                <button
                  type="button"
                  disabled={emailOtp.loading}
                  onClick={() => void sendOtp("EMAIL")}
                  className="shrink-0 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-bold text-indigo-700 hover:bg-indigo-100 disabled:opacity-60"
                >
                  {emailOtp.loading ? "..." : emailOtp.sent ? "Resend" : "Verify Email"}
                </button>
              )}
            </div>
            {emailOtp.sent && !emailOtp.verified && (
              <div className="mt-2 flex gap-2">
                <input
                  type="text"
                  maxLength={6}
                  value={emailOtp.code}
                  onChange={(e) => setEmailOtp((p) => ({ ...p, code: e.target.value.replace(/\D/g, "") }))}
                  placeholder="6-digit OTP"
                  className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-1.5 font-mono text-sm tracking-widest outline-none focus:border-indigo-500"
                />
                <button
                  type="button"
                  disabled={emailOtp.loading}
                  onClick={() => void checkOtp("EMAIL")}
                  className="rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-60"
                >
                  Confirm
                </button>
              </div>
            )}
            {emailOtp.message && (
              <p className="mt-1.5 text-[11px] font-medium text-emerald-700">{emailOtp.message}</p>
            )}
            {emailOtp.error && (
              <p className="mt-1.5 text-[11px] font-medium text-red-600">{emailOtp.error}</p>
            )}
          </div>

          {/* Phone + Optional OTP Verification */}
          <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-700">
                Mobile Number <span className="font-normal text-slate-400">(optional)</span>
              </label>
              {phoneOtp.verified && (
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Verified
                </span>
              )}
            </div>
            <div className="mt-1 flex gap-2">
              <input
                type="tel"
                value={phone}
                disabled={phoneOtp.verified}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (phoneOtp.sent) setPhoneOtp(INITIAL_OTP);
                }}
                placeholder="9876543210"
                className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500 disabled:bg-slate-100"
              />
              {!phoneOtp.verified && phone.trim().length > 0 && (
                <button
                  type="button"
                  disabled={phoneOtp.loading}
                  onClick={() => void sendOtp("PHONE")}
                  className="shrink-0 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700 hover:bg-emerald-100 disabled:opacity-60"
                >
                  {phoneOtp.loading ? "..." : phoneOtp.sent ? "Resend" : "Verify OTP"}
                </button>
              )}
            </div>
            {phoneOtp.sent && !phoneOtp.verified && (
              <div className="mt-2 flex gap-2">
                <input
                  type="text"
                  maxLength={6}
                  value={phoneOtp.code}
                  onChange={(e) => setPhoneOtp((p) => ({ ...p, code: e.target.value.replace(/\D/g, "") }))}
                  placeholder="6-digit OTP"
                  className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-1.5 font-mono text-sm tracking-widest outline-none focus:border-emerald-500"
                />
                <button
                  type="button"
                  disabled={phoneOtp.loading}
                  onClick={() => void checkOtp("PHONE")}
                  className="rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-60"
                >
                  Confirm
                </button>
              </div>
            )}
            {phoneOtp.message && (
              <p className="mt-1.5 text-[11px] font-medium text-emerald-700">{phoneOtp.message}</p>
            )}
            {phoneOtp.error && (
              <p className="mt-1.5 text-[11px] font-medium text-red-600">{phoneOtp.error}</p>
            )}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700">Password</label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min 6 characters"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                GSTIN <span className="font-normal text-slate-400">(optional)</span>
              </label>
              <input
                type="text"
                value={gstNumber}
                onChange={(e) => setGstNumber(e.target.value.toUpperCase())}
                placeholder="22AAAAA0000A1Z5"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 font-mono text-sm uppercase outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Outlet Address <span className="font-normal text-slate-400">(optional)</span>
            </label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Shop 4, Indiranagar, Bengaluru"
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500"
            />
          </div>

          {error && (
            <p className="rounded-xl bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-indigo-600 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-60"
          >
            {loading ? "Creating Workspace..." : "Create Restaurant & Add Menu"}
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-slate-500">
          Already registered?{" "}
          <Link href="/login" className="font-bold text-indigo-600 hover:underline">
            Sign in here
          </Link>
        </p>
      </div>
    </main>
  );
}
