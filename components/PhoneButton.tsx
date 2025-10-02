"use client";
import Image from "next/image";

const PHONE_URL = "tel:+971501487330";

export default function PhoneButton() {
  return (
    <a
      href={PHONE_URL}
      aria-label="Call us"
      className="fixed bottom-20 right-4 z-[2000] rounded-full shadow-lg
                 p-0 hover:shadow-xl transition
                 hover:scale-105 active:scale-95"
    >
      <Image
        src="/images/ph2.png" // <-- Add your phone icon image here
        alt="Phone"
        width={56}
        height={56}
        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-transparent"
        loading="lazy"
        priority={false}
      />
    </a>
  );
}