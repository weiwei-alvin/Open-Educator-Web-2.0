/**
 * Split authored text into paragraphs on blank lines, so a text block
 * whose body contains "\n\n" renders as several <p> instead of one blob.
 * Single newlines stay inside their paragraph.
 */
export function paragraphs(text: string | undefined): string[] {
  if (!text) return [];
  return text
    .split(/\r?\n[ \t]*\r?\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}
