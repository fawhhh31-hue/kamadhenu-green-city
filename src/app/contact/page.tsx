"use client";

import React, { useState } from "react";
import { MapPin, Mail, Phone, Check } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { createClient } from "@/lib/supabase/client";

export default function ContactPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [inquiryFocus, setInquiryFocus] = useState("Acquiring a Residence");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    const supabase = createClient();
    if (supabase) {
      const { error } = await supabase.from("contact_requests").insert({
        full_name: fullName.trim(),
        email: email.trim(),
        phone: phone.trim() || null,
        inquiry_focus: inquiryFocus,
        message: message.trim(),
      });

      if (error) {
        setErrorMsg(error.message);
        setSubmitting(false);
        return;
      }
    }

    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F0E6] text-[#292720]">
      <Navbar />

      <main className="flex-1 pt-32 pb-24 max-w-6xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-sans tracking-[0.2em] text-[#495744] uppercase">
              Private Advisory
            </p>
            <h1 className="font-display text-4xl sm:text-5xl text-[#292720] font-normal">
              Speak With an Architectural Advisor
            </h1>
            <p className="text-base text-[#292720]/75 leading-relaxed">
              Whether acquiring a coastal sanctuary, commissioning an off-market
              search, or presenting a residence for stewardship, our partners
              offer discreet, unhurried counsel.
            </p>

            <div className="space-y-4 pt-4 border-t border-[#D8C7AC]">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#34483B] mt-0.5" />
                <div>
                  <p className="font-medium text-sm">Montecito &amp; London Studios</p>
                  <p className="text-sm text-[#495744]">
                    1240 Coast Village Rd, Montecito &middot; 18 Chiltern St, Marylebone
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#34483B] mt-0.5" />
                <div>
                  <p className="font-medium text-sm">Direct Concierge</p>
                  <p className="text-sm text-[#495744]">+91 73307 33964</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#34483B] mt-0.5" />
                <div>
                  <p className="font-medium text-sm">Electronic Dispatch</p>
                  <p className="text-sm text-[#495744]">concierge@kamadhenugreencity.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-[#E6DCCB]/65 border border-[#D8C7AC] p-6 sm:p-10">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="h-12 w-12 rounded-full bg-[#34483B] text-[#F4F0E6] flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h2 className="font-display text-3xl text-[#292720]">
                  Consultation Request Received
                </h2>
                <p className="text-sm text-[#292720]/75 max-w-md mx-auto">
                  Your message has been saved and a senior partner will reach
                  out within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="First & Last Name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Julianne Mercer"
                    required
                  />
                  <Input
                    label="Email Address"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="julianne@domain.com"
                    required
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Telephone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 73307 33964"
                  />
                  <Select
                    label="Inquiry Focus"
                    value={inquiryFocus}
                    onChange={(e) => setInquiryFocus(e.target.value)}
                  >
                    <option value="Acquiring a Residence">Acquiring a Residence</option>
                    <option value="Presenting a Property">Presenting a Property</option>
                    <option value="Investment & Development Advisory">
                      Investment &amp; Development Advisory
                    </option>
                    <option value="Editorial & Press">Editorial &amp; Press</option>
                  </Select>
                </div>
                <Textarea
                  label="Message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your preferred architecture, landscape, or timeline..."
                  required
                />

                {errorMsg && (
                  <p className="text-xs text-[#B87559] bg-[#B87559]/10 border border-[#B87559]/30 rounded-lg px-3 py-2">
                    Supabase Error: {errorMsg}
                  </p>
                )}

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={submitting}
                  className="w-full"
                >
                  {submitting ? "Sending Inquiry..." : "Send Private Inquiry"}
                </Button>
              </form>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
