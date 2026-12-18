"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Compass, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Input";
import { GoogleAuthButton } from "@/components/auth/GoogleAuthButton";
import { createClient } from "@/lib/supabase/client";

export default function RegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("customer");
  const [status, setStatus] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setStatus("Creating your account...");
    const normalizedEmail = email.trim().toLowerCase();
    const isAdmin = normalizedEmail === "fawhhh31@gmail.com";
    const supabase = createClient();

    if (supabase) {
      const { data, error } = await supabase.auth.signUp({
        email: normalizedEmail,
        password,
        options: {
          data: {
            full_name: fullName.trim(),
            role: isAdmin ? "admin" : role,
          },
        },
      });

      if (error) {
        setStatus(null);
        setErrorMsg(error.message);
        return;
      }

      if (data.user && !data.session) {
        setStatus(
          "Account created! Please check your email inbox to confirm your address before logging in."
        );
        return;
      }
    }

    setStatus("Membership created. Opening your workspace...");
    router.push(isAdmin ? "/admin" : `/dashboard?role=${role}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F0E6] text-[#292720]">
      <Navbar />

      <main className="flex-1 pt-32 pb-24 flex items-center justify-center px-5">
        <div className="w-full max-w-md rounded-2xl bg-[#E6DCCB]/65 border border-[#D8C7AC] p-8 sm:p-10 shadow-sm">
          <div className="flex items-center justify-between gap-2.5 mb-6">
            <div className="flex items-center gap-2.5">
              <span className="h-9 w-9 rounded-full bg-[#34483B] text-[#F4F0E6] flex items-center justify-center">
                <Compass className="w-4 h-4" />
              </span>
              <span className="font-display text-xl tracking-[0.12em]">KAMADHENU</span>
            </div>
            <div className="inline-flex rounded-full bg-[#F4F0E6] border border-[#D8C7AC] p-1 text-xs font-sans font-medium">
              <Link
                href="/login"
                className="px-3.5 py-1 rounded-full text-[#292720]/75 hover:text-[#292720] transition-colors"
              >
                Login
              </Link>
              <span className="px-3.5 py-1 rounded-full bg-[#34483B] text-[#F4F0E6]">
                Register
              </span>
            </div>
          </div>

          <h1 className="font-display text-3xl text-[#292720] font-normal">
            Create Your Account
          </h1>
          <p className="mt-2 text-sm text-[#292720]/70">
            Select your role to tailor your architectural marketplace
            experience.
          </p>

          <div className="mt-6">
            <GoogleAuthButton redirectPath={`/dashboard?role=${role}`} />
            <div className="my-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-[#D8C7AC]" />
              <span className="text-xs font-sans text-[#495744]">or</span>
              <div className="h-px flex-1 bg-[#D8C7AC]" />
            </div>
          </div>

          <form onSubmit={handleRegister} className="space-y-4">
            <Input
              label="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Elena Rostova"
              required
            />
            <Input
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="elena@domain.com"
              required
            />
            <Select
              label="Account Role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="customer">Private Buyer / Collector</option>
              <option value="owner">Property Owner</option>
              <option value="agent">Architectural Advisor / Agent</option>
              <option value="builder">Developer / Builder Studio</option>
            </Select>
            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a secure password (min 6 chars)"
              minLength={6}
              required
            />

            {errorMsg && (
              <p className="text-xs text-[#B87559] bg-[#B87559]/10 border border-[#B87559]/30 rounded-lg px-3 py-2">
                {errorMsg}
              </p>
            )}

            {status && (
              <p className="text-xs font-medium text-[#34483B] bg-[#A6AD96]/30 rounded-lg px-3 py-2">
                {status}
              </p>
            )}

            <Button type="submit" variant="primary" className="w-full mt-2">
              Complete Registration
              <ArrowRight className="w-4 h-4" />
            </Button>
          </form>

          <p className="mt-6 pt-6 border-t border-[#D8C7AC] text-center text-xs text-[#495744]">
            Already a member?{" "}
            <Link
              href="/login"
              className="font-medium text-[#34483B] underline underline-offset-4"
            >
              Login
            </Link>
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
