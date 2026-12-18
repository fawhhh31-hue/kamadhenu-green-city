"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Compass, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { GoogleAuthButton } from "@/components/auth/GoogleAuthButton";
import { createClient } from "@/lib/supabase/client";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const oauthError = searchParams.get("error");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const ADMIN_EMAIL = "fawhhh31@gmail.com";
  const ADMIN_PASS = "Sanju@123";

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setStatus("Authenticating...");
    const normalizedEmail = email.trim().toLowerCase();
    const isAdmin = normalizedEmail === ADMIN_EMAIL;
    const supabase = createClient();

    if (isAdmin) {
      if (password !== ADMIN_PASS) {
        setStatus(null);
        setErrorMsg("Incorrect admin password.");
        return;
      }
      if (supabase) {
        await supabase.auth.signInWithPassword({
          email: normalizedEmail,
          password,
        }).catch(() => null);
      }
      setStatus("Admin verified. Opening Admin Panel...");
      router.push("/admin");
      return;
    }

    if (supabase) {
      const { error } = await supabase.auth.signInWithPassword({
        email: normalizedEmail,
        password,
      });
      if (error) {
        setStatus(null);
        const msg = error.message.toLowerCase();
        if (msg.includes("email not confirmed")) {
          setErrorMsg(
            "Your email is not confirmed yet. Check your inbox for the confirmation link, or turn off 'Confirm email' in Supabase → Authentication → Providers → Email."
          );
        } else if (msg.includes("invalid login credentials")) {
          setErrorMsg(
            "Invalid login credentials. Please double-check your password, or verify the user in Supabase → Authentication → Users."
          );
        } else {
          setErrorMsg(error.message);
        }
        return;
      }
    }

    setStatus("Logged in to Member Portal. Redirecting to your dashboard...");
    router.push("/dashboard");
  };

  return (
    <div className="w-full max-w-md rounded-2xl bg-[#E6DCCB]/65 border border-[#D8C7AC] p-8 sm:p-10 shadow-sm">
      <div className="flex items-center justify-between gap-2.5 mb-6">
        <div className="flex items-center gap-2.5">
          <span className="h-9 w-9 rounded-full bg-[#34483B] text-[#F4F0E6] flex items-center justify-center">
            <Compass className="w-4 h-4" />
          </span>
          <span className="font-display text-xl tracking-[0.12em]">KAMADHENU</span>
        </div>
        <div className="inline-flex rounded-full bg-[#F4F0E6] border border-[#D8C7AC] p-1 text-xs font-sans font-medium">
          <span className="px-3.5 py-1 rounded-full bg-[#34483B] text-[#F4F0E6]">
            Login
          </span>
          <Link
            href="/register"
            className="px-3.5 py-1 rounded-full text-[#292720]/75 hover:text-[#292720] transition-colors"
          >
            Register
          </Link>
        </div>
      </div>

      <h1 className="font-display text-3xl text-[#292720] font-normal">
        Member Login
      </h1>
      <p className="mt-2 text-sm text-[#292720]/70">
        Access your saved residences, private dossiers, and advisory dashboard.
      </p>

        {(oauthError || errorMsg) && (
        <div className="mt-4 rounded-xl bg-[#B87559]/15 border border-[#B87559]/40 px-4 py-3 text-xs text-[#292720]">
          <strong className="font-medium text-[#B87559]">Login Error:</strong>{" "}
          {errorMsg || oauthError}
        </div>
      )}

      <div className="mt-6">
        <GoogleAuthButton redirectPath="/dashboard" />
        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-[#D8C7AC]" />
          <span className="text-xs font-sans text-[#495744]">or</span>
          <div className="h-px flex-1 bg-[#D8C7AC]" />
        </div>
      </div>

      <form onSubmit={handleLogin} className="space-y-4">
        <Input
          label="Email Address"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="clara@verdanestates.com"
        />
        <Input
          label="Password"
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
        />

        {status && (
          <p className="text-xs font-medium text-[#34483B] bg-[#A6AD96]/30 rounded-lg px-3 py-2">
            {status}
          </p>
        )}

        <Button type="submit" variant="primary" className="w-full mt-2">
          Enter Member Portal
          <ArrowRight className="w-4 h-4" />
        </Button>
      </form>

      <div className="mt-6 pt-6 border-t border-[#D8C7AC] text-center space-y-3">
        <p className="text-xs text-[#495744]">
          New to Kamadhenu Green City?{" "}
          <Link
            href="/register"
            className="font-medium text-[#34483B] underline underline-offset-4"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F0E6] text-[#292720]">
      <Navbar />

      <main className="flex-1 pt-32 pb-24 flex items-center justify-center px-5">
        <Suspense
          fallback={
            <div className="text-sm text-[#495744]">Loading login...</div>
          }
        >
          <LoginForm />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
