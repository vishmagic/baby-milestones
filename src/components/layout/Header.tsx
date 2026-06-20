import Link from "next/link";

interface HeaderProps {
  transparent?: boolean;
}

export function Header({ transparent = false }: HeaderProps) {
  return (
    <header
      style={{
        background: transparent ? "transparent" : "rgba(250,249,246,0.92)",
        borderBottom: transparent ? "none" : "1px solid #e3e2e0",
        backdropFilter: transparent ? "none" : "blur(8px)",
      }}
    >
      <div className="mx-auto flex h-14 max-w-screen-2xl items-center justify-between px-5">
        {/* Wordmark */}
        <Link
          href="/"
          className="flex items-center gap-2.5 hover:opacity-80 transition-opacity"
        >
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <circle cx="14" cy="14" r="14" fill="#ffd9df" />
            <path
              d="M18 9.5A6.5 6.5 0 0 1 11.5 16 6.5 6.5 0 0 0 18 9.5Z"
              fill="#864e5a"
              stroke="#864e5a"
              strokeWidth="0.5"
              strokeLinejoin="round"
            />
            <circle cx="19" cy="10" r="1.2" fill="#864e5a" />
            <circle cx="17" cy="7.5" r="0.8" fill="#864e5a" />
            <circle cx="20.5" cy="12.5" r="0.6" fill="#864e5a" />
          </svg>
          <span
            className="text-lg font-bold tracking-tight"
            style={{ fontFamily: "var(--font-heading)", color: "#1a1c1a" }}
          >
            Lullaby
          </span>
        </Link>

        <nav
          className="flex items-center gap-5 text-sm font-medium"
          style={{ color: "#514345" }}
        >
          <a
            href="https://www.cdc.gov/act-early/milestones/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:block hover:text-foreground transition-colors"
          >
            CDC Guidelines ↗
          </a>
        </nav>
      </div>
    </header>
  );
}
