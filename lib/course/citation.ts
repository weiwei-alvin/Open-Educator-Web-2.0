/** Citations mark journal and book titles with single asterisks
 * (for example *Perspectives on Psychological Science, 10*(2)).
 * Split a citation into plain and italic parts so the asterisks
 * render as italics instead of showing literally. An unmatched
 * asterisk stays as plain text. */
export type CitationPart = { text: string; italic: boolean };

export function citationParts(citation: string): CitationPart[] {
  const parts: CitationPart[] = [];
  const pattern = /\*([^*]+)\*/g;
  let last = 0;
  for (const match of citation.matchAll(pattern)) {
    if (match.index > last) parts.push({ text: citation.slice(last, match.index), italic: false });
    parts.push({ text: match[1], italic: true });
    last = match.index + match[0].length;
  }
  if (last < citation.length) parts.push({ text: citation.slice(last), italic: false });
  return parts.length ? parts : [{ text: citation, italic: false }];
}
