// components/WhatsAppButton.tsx
"use client";
import Image from "next/image";

const WHATSAPP_URL = "https://wa.me/971501487330"; // no spaces or '+'

export default function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-4 right-4 z-[2000] rounded-full shadow-lg
                 p-0 hover:shadow-xl transition
                 hover:scale-105 active:scale-95"
    >
      <Image
        src="/images/whatsapp1.png"
        alt="WhatsApp"
        width={56}
        height={56}
        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full"
        loading="lazy"
        priority={false}
      />
    </a>
  );
}