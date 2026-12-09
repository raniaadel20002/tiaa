"use client";

import { ContactForm } from "./contact-form";
import { ContactHero } from "./contact-hero";
import { ContactInfo } from "./contact-info";
import { ContactMap } from "./contact-map";

export function ContactSection() {
  return (
    <div className="min-h-screen bg-[#F6F7F3]">
      <ContactHero />

      <main className="mx-auto w-full max-w-[1392px] px-[18px] py-10 sm:px-[30px] sm:py-14 lg:px-12 lg:py-16">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-12">
          <ContactInfo />
          <ContactForm />
        </div>

        <div className="mt-10 lg:mt-12">
          <ContactMap />
        </div>
      </main>
    </div>
  );
}
