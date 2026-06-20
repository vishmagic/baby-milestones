export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-muted/50 py-8 text-center text-xs text-muted-foreground">
      <p className="max-w-2xl mx-auto px-4">
        Content based on{" "}
        <a
          href="https://www.cdc.gov/act-early/milestones/index.html"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-foreground"
        >
          CDC Act Early
        </a>
        ,{" "}
        <a
          href="https://pathways.org/track/milestones"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-foreground"
        >
          Pathways.org
        </a>
        ,{" "}
        <a
          href="https://www.hopkinsmedicine.org/health/wellness-and-prevention/babies-and-toddlers-developmental-milestones"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-foreground"
        >
          Hopkins Medicine
        </a>
        , and{" "}
        <a
          href="https://raisingchildren.net.au/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-foreground"
        >
          Raising Children
        </a>
        .
      </p>
      <p className="mt-2 text-[11px] text-muted-foreground/70">
        For educational purposes only. Always consult your pediatrician for medical advice.
      </p>
    </footer>
  );
}
