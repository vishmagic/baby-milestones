"use client";

import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { cn } from "@/lib/utils";

export function ChatDrawer() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* FAB */}
      <button
        onClick={() => setOpen(true)}
        aria-label="Open milestone assistant"
        className={cn(
          "fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-all hover:bg-primary/90 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          open && "hidden"
        )}
      >
        <MessageCircle className="h-6 w-6" />
      </button>

      {/* Slide-over panel */}
      {open && (
        <div className="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col border-l border-border bg-background shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <div>
              <p className="font-heading text-sm font-bold text-foreground">
                Milestone Assistant
              </p>
              <p className="text-xs text-muted-foreground">
                AI-powered help — coming soon
              </p>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto px-4 py-6">
            <div className="rounded-xl bg-muted/60 p-4 text-sm text-muted-foreground">
              <p className="font-medium text-foreground mb-1">
                Coming in Phase 3 ✨
              </p>
              <p className="leading-relaxed">
                Ask questions like &ldquo;My 9-month-old isn&apos;t sitting yet — what should I
                look for?&rdquo; or &ldquo;What activities help with language development at 18
                months?&rdquo;
              </p>
              <p className="mt-3 text-xs italic">
                Answers will be grounded in the milestone and ability data shown
                in the timeline — no hallucinations.
              </p>
            </div>
          </div>

          {/* Input — disabled stub */}
          <div className="border-t border-border px-4 py-3">
            <div className="flex items-center gap-2 rounded-lg border border-border bg-muted/40 px-3 py-2">
              <input
                disabled
                placeholder="Ask about milestones…"
                className="flex-1 bg-transparent text-sm text-muted-foreground placeholder:text-muted-foreground/60 outline-none cursor-not-allowed"
              />
              <Send className="h-4 w-4 text-muted-foreground/40" />
            </div>
            <p className="mt-1.5 text-[10px] text-muted-foreground/60 text-center">
              Not a substitute for medical advice.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
