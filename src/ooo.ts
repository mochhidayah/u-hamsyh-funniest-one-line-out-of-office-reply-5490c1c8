// ooo.ts — a tiny assembler for one-line out-of-office replies.
//
// The joke is built from named segments instead of one pasted string, so
// each beat (apology, return date, handoff, punchline) can be swapped or
// reordered without touching the others. The assembler then polishes the
// result into a single line that fits the competition gate (1-160 chars).

export type SegmentKind = "apology" | "return" | "handoff" | "punch";

export interface Segment {
  kind: SegmentKind;
  text: string;
}

/** The four beats of this entry's reply, in the order they are spoken. */
export function beats(): Segment[] {
  return [
    { kind: "apology", text: "Sorry" },
    { kind: "return", text: "I'm away until Monday" },
    {
      kind: "handoff",
      text: "Your email has been forwarded to Future Me",
    },
    { kind: "punch", text: "who is also ignoring it" },
  ];
}

/**
 * Stitch segments into one line. The apology takes an em dash, the return
 * takes a full stop, and the handoff flows into the punchline with a comma
 * so the twist lands in the same breath as the setup.
 */
export function stitch(segments: Segment[]): string {
  const byKind = new Map<SegmentKind, string>();
  for (const s of segments) byKind.set(s.kind, s.text);
  const apology = byKind.get("apology") ?? "";
  const ret = byKind.get("return") ?? "";
  const handoff = byKind.get("handoff") ?? "";
  const punch = byKind.get("punch") ?? "";
  const head = [apology, ret].filter(Boolean).join(" — ");
  const tail = [handoff, punch].filter(Boolean).join(", ");
  return [head, tail].filter(Boolean).join(". ") + ".";
}

/** Collapse stray whitespace, drop any line breaks, trim the ends. */
export function polish(line: string): string {
  return line.replace(/\s+/g, " ").trim();
}

/**
 * Enforce the gate: one line, 1-160 chars, not only whitespace. If a line
 * ever runs long, cut at the last word boundary that still fits and add an
 * ellipsis instead of chopping mid-word.
 */
export function fit(line: string, max = 160): string {
  const clean = polish(line);
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > 0 ? cut.slice(0, lastSpace) : cut) + "…";
}

export interface Validation {
  ok: boolean;
  reasons: string[];
}

/** The same checks the sealed scorer runs, mirrored here for a fast fail. */
export function validate(line: string): Validation {
  const reasons: string[] = [];
  if (line.length < 1) reasons.push("empty");
  if (line.length > 160) reasons.push(`too long: ${line.length} chars`);
  if (line.trim().length === 0) reasons.push("only whitespace");
  if (line.includes("\n") || line.includes("\r")) {
    reasons.push("more than one line");
  }
  return { ok: reasons.length === 0, reasons };
}

/** Compose the entry's final line: beats -> stitch -> fit -> validate. */
export function composeReply(): { line: string; validation: Validation } {
  const line = fit(stitch(beats()));
  return { line, validation: validate(line) };
}
