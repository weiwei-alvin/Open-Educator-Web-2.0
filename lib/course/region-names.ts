/**
 * Accessible names for course regions.
 *
 * Order is always section context first, then a kept label
 * （情境／示範拆解／任務版本切換） when there is one, then the block's own
 * title/prompt: 「節情境｜標籤｜標題」. Blocks whose title repeats the
 * section title (or goal/note text with no title) would otherwise all
 * be named just the section, so siblings that would produce the same
 * region name get an ordinal in their context, whatever their type.
 */

export type NamedBlock = {
  type: string;
  title?: string;
  prompt?: string;
  name?: string;
  variant?: string;
};

/** Join name parts, dropping repeats and parts an earlier part covers. */
export function regionName(locale: string, ...parts: (string | undefined)[]): string {
  const sep = locale === "en" ? " | " : "｜";
  const kept: string[] = [];
  for (const part of parts) {
    const value = part?.trim();
    if (!value || kept.includes(value)) continue;
    if (kept.some((earlier) => earlier.startsWith(value))) continue;
    kept.push(value);
  }
  return kept.join(sep);
}

/**
 * The part of a block's region name after the section context, as a
 * grouping key: two blocks with the same key would share a region
 * name unless their contexts carry ordinals. A title the section
 * title already covers contributes nothing, and only scene/demo
 * text variants contribute their kept label.
 */
export function regionKey(block: NamedBlock, stepTitle: string): string {
  const own = (value?: string) =>
    value && !stepTitle.startsWith(value.trim()) ? value.trim() : "";
  switch (block.type) {
    case "text": {
      const label = block.variant === "scene" || block.variant === "demo" ? block.variant : "";
      return [label, own(block.title)].filter(Boolean).join("|");
    }
    case "version-task":
      return ["version-task", own(block.title)].filter(Boolean).join("|");
    case "method-card":
      return own(block.name);
    case "choice":
    case "scale":
    case "multi":
    case "sort":
    case "reflection":
      return own(block.prompt);
    default:
      // Titled widgets: a title the section already covers keys as
      // "" and groups with goal/note text, not as its widget type.
      return own(block.title);
  }
}

/**
 * Accessible-name context for one block: the section title, plus an
 * ordinal when sibling blocks would produce the same region name
 * (for example a goal text, a knowledge card titled with the section
 * name, and a note text in one section).
 */
export function blockContext(
  stepTitle: string,
  blocks: NamedBlock[],
  index: number,
  locale: string,
): string {
  const mine = regionKey(blocks[index], stepTitle);
  const siblings = blocks.filter((block) => regionKey(block, stepTitle) === mine);
  if (siblings.length < 2) return stepTitle;
  const ordinal = siblings.indexOf(blocks[index]) + 1;
  return locale === "en"
    ? `${stepTitle} (${ordinal} of ${siblings.length})`
    : `${stepTitle}（${ordinal}／${siblings.length}）`;
}
