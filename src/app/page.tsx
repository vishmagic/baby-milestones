import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/Header";

export default function HomePage() {
  return (
    <div
      className="flex flex-col h-dvh overflow-hidden"
      style={{
        background: "linear-gradient(160deg, #ffd9df 0%, #faf9f6 45%, #bddefe 100%)",
      }}
    >
      <Header transparent />

      {/* Hero fills the rest of the viewport */}
      <main className="relative flex-1 overflow-hidden flex flex-col">

        {/* Text — upper portion */}
        <div className="relative z-10 mx-auto max-w-2xl px-6 pt-16 text-center">
          <h1
            className="text-2xl font-bold leading-snug tracking-tight sm:text-3xl"
            style={{ fontFamily: "var(--font-heading)", color: "#1a1c1a" }}
          >
            Your child&apos;s first three years,{" "}
            <span style={{ color: "#864e5a" }}>thoughtfully mapped</span> —
            milestones, abilities, and the play that grows alongside them.
          </h1>

          <div className="mt-7 flex justify-center">
            <Link
              href="/milestones"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white shadow-md transition-all hover:shadow-lg hover:scale-[1.02]"
              style={{ background: "#864e5a" }}
            >
              Explore the timeline
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Baby face — large, peeking up from the bottom */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2"
          style={{ width: 680, height: 680 }}
        >
          <div
            className="absolute inset-0 rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(255,183,197,0.45) 0%, transparent 70%)",
            }}
          />
          <Image
            src="/babyface.svg"
            alt="Cute baby peeking up"
            fill
            style={{
              objectFit: "contain",
              objectPosition: "top center",
              transform: "translateY(42%)",
            }}
            priority
          />
        </div>
      </main>
    </div>
  );
}
