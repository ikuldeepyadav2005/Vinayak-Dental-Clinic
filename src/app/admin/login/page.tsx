"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Mail, ShieldCheck, KeyRound, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { useAdminAuth, AdminRole } from "@/context/AdminAuthContext";
import { clinicInfo } from "@/data/clinicData";

export default function AdminLoginPage() {
  const router = useRouter();
  const { login, verify2FA, is2FAVerificationRequired } = useAdminAuth();

  const [email, setEmail] = useState("admin@vinayakdental.com");
  const [password, setPassword] = useState("admin123");
  const [role, setRole] = useState<AdminRole>("Admin");
  const [rememberMe, setRememberMe] = useState(true);
  const [twoFactorCode, setTwoFactorCode] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [forgotMsg, setForgotMsg] = useState("");

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (is2FAVerificationRequired) {
      const ok = verify2FA(twoFactorCode);
      if (ok) {
        router.push("/admin/dashboard");
      } else {
        setErrorMsg("Invalid 2FA code. Please enter 123456 for demo.");
      }
      return;
    }

    const success = login(email, password, role, rememberMe);
    if (success) {
      router.push("/admin/dashboard");
    }
  };

  const handleQuickFill = () => {
    setEmail("admin@vinayakdental.com");
    setPassword("admin123");
    setRole("Admin");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Background Soft Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md bg-slate-900/90 border border-slate-800 rounded-3xl p-8 shadow-2xl backdrop-blur-xl relative z-10 space-y-6">
        
        {/* Header Branding */}
        <div className="text-center space-y-2">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-500 via-sky-600 to-blue-600 text-white flex items-center justify-center mx-auto shadow-lg shadow-sky-500/25">
            <svg className="w-9 h-9 fill-current" viewBox="0 0 24 24">
              <path d="M12 2C8.5 2 6 3.5 6 6c0 2.5 1 5 1.5 7.5S8.5 19 10 21c1.5 2 2.5 1 3.5 0s1.5-1 3-3.5 1.5-6.5 1.5-9C18 3.5 15.5 2 12 2zm0 15c-1.5 0-2.5-3-3-5.5S8 6 12 6s2.5 3 3 5.5-1.5 5.5-3 5.5z"/>
            </svg>
          </div>
          <h1 className="text-2xl font-black">{clinicInfo.name}</h1>
          <p className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Admin Panel Portal</p>
        </div>

        {/* Quick Fill Demo Banner */}
        <div className="p-3 bg-sky-950/60 border border-sky-800/80 rounded-2xl flex items-center justify-between text-xs">
          <span className="text-sky-200 font-semibold">Demo Credentials Ready</span>
          <button
            type="button"
            onClick={handleQuickFill}
            className="px-2.5 py-1 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-[11px] transition-colors"
          >
            Auto Fill
          </button>
        </div>

        {errorMsg && (
          <div className="p-3 bg-red-950/80 border border-red-800 rounded-xl text-xs text-red-300 font-semibold text-center">
            {errorMsg}
          </div>
        )}

        {forgotMsg && (
          <div className="p-3 bg-emerald-950/80 border border-emerald-800 rounded-xl text-xs text-emerald-300 font-semibold text-center">
            {forgotMsg}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLoginSubmit} className="space-y-4">
          
          {!is2FAVerificationRequired ? (
            <>
              {/* Role Selector */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Access Role
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as AdminRole)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs font-bold outline-none focus:ring-2 focus:ring-sky-500"
                >
                  <option value="Admin">Admin (Full Control)</option>
                  <option value="Staff">Staff (Content & Patients)</option>
                  <option value="Receptionist">Receptionist (Leads Only)</option>
                </select>
              </div>

              {/* Email */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
              </div>

              {/* Remember & Forgot */}
              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-2 cursor-pointer text-slate-400">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded bg-slate-800 border-slate-700 text-sky-500"
                  />
                  <span>Remember Me</span>
                </label>
                <button
                  type="button"
                  onClick={() => setForgotMsg("Password reset link sent to admin@vinayakdental.com")}
                  className="text-sky-400 hover:underline"
                >
                  Forgot Password?
                </button>
              </div>
            </>
          ) : (
            /* 2FA Step */
            <div className="space-y-3">
              <div className="p-3 bg-amber-950/60 border border-amber-800 rounded-xl text-xs text-amber-300 font-semibold text-center">
                🔒 2-Factor Authentication Required. Enter code <strong>123456</strong>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  6-Digit Verification Code
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
                  <input
                    type="text"
                    required
                    maxLength={6}
                    placeholder="123456"
                    value={twoFactorCode}
                    onChange={(e) => setTwoFactorCode(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-base tracking-widest font-black outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Submit CTA */}
          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-sky-600 to-cyan-500 hover:from-sky-700 hover:to-cyan-600 text-white font-black text-sm shadow-lg shadow-sky-500/25 flex items-center justify-center gap-2 transition-all transform active:scale-95"
          >
            <span>{is2FAVerificationRequired ? "Verify Code & Sign In" : "Sign In to Admin Panel"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

        </form>

        <div className="text-center pt-2">
          <p className="text-[11px] text-slate-500">
            Protected by JWT Encryption & Role-Based Access Control
          </p>
        </div>

      </div>
    </div>
  );
}
