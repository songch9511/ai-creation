// A small server-side Markdown renderer for the legal documents in content/legal.
// It supports only what those files use: headings, paragraphs, lists (nested,
// ordered and unordered), tables, blockquotes, horizontal rules, bold, inline
// code and links. It builds React elements, never an HTML string, so every piece
// of text is escaped by React and raw HTML in the source stays literal text.
// Links are limited to https, mailto, in-page anchors and the sibling legal files.
import { createElement, type ReactNode } from "react";

export type Block =
  | { type: "heading"; level: number; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; ordered: boolean; start: number; items: Block[][] }
  | { type: "table"; header: string[]; rows: string[][] }
  | { type: "blockquote"; children: Block[] }
  | { type: "rule" };

const headingPattern = /^(#{1,6})\s+(.*?)\s*#*\s*$/;
const rulePattern = /^\s*(?:-{3,}|\*{3,}|_{3,})\s*$/;
const quotePattern = /^\s*>/;
const itemPattern = /^(\s*)([-*+]|\d{1,9}[.)])\s+(.*)$/;
const tableDivider = /^\s*\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)*\|?\s*$/;

const indent = (line: string) => line.length - line.trimStart().length;
const isBlank = (line: string) => line.trim() === "";
const isTableStart = (lines: string[], i: number) =>
  lines[i].trimStart().startsWith("|") && i + 1 < lines.length && tableDivider.test(lines[i + 1]);
const splitRow = (line: string) =>
  line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());

/** Parses Markdown source into blocks. */
export function parseMarkdown(source: string): Block[] {
  return parseBlocks(source.replace(/\r\n?/g, "\n").split("\n"));
}

function parseBlocks(lines: string[]): Block[] {
  const blocks: Block[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (isBlank(line)) {
      i++;
      continue;
    }
    const heading = headingPattern.exec(line.trim());
    if (heading && indent(line) < 4) {
      blocks.push({ type: "heading", level: heading[1].length, text: heading[2] });
      i++;
      continue;
    }
    if (rulePattern.test(line)) {
      blocks.push({ type: "rule" });
      i++;
      continue;
    }
    if (quotePattern.test(line)) {
      const inner: string[] = [];
      while (i < lines.length && quotePattern.test(lines[i])) {
        inner.push(lines[i].replace(/^\s*> ?/, ""));
        i++;
      }
      blocks.push({ type: "blockquote", children: parseBlocks(inner) });
      continue;
    }
    if (isTableStart(lines, i)) {
      const header = splitRow(line);
      const rows: string[][] = [];
      i += 2;
      while (i < lines.length && lines[i].trimStart().startsWith("|")) {
        const cells = splitRow(lines[i]);
        rows.push(header.map((_, column) => cells[column] ?? ""));
        i++;
      }
      blocks.push({ type: "table", header, rows });
      continue;
    }
    if (itemPattern.test(line)) {
      const list = parseList(lines, i);
      blocks.push(list.block);
      i = list.next;
      continue;
    }
    const text: string[] = [line.trim()];
    i++;
    while (i < lines.length && !isBlank(lines[i]) && !startsBlock(lines, i)) {
      text.push(lines[i].trim());
      i++;
    }
    blocks.push({ type: "paragraph", text: text.join("\n") });
  }
  return blocks;
}

function startsBlock(lines: string[], i: number): boolean {
  const line = lines[i];
  return headingPattern.test(line.trim()) || rulePattern.test(line) || quotePattern.test(line) ||
    isTableStart(lines, i) || itemPattern.test(line);
}

function parseList(lines: string[], start: number): { block: Block; next: number } {
  const first = itemPattern.exec(lines[start])!;
  const base = first[1].length;
  const ordered = /\d/.test(first[2]);
  const items: Block[][] = [];
  let i = start;
  while (i < lines.length) {
    const marker = itemPattern.exec(lines[i]);
    if (!marker || marker[1].length !== base || /\d/.test(marker[2]) !== ordered) break;
    const contentIndent = base + marker[2].length + 1;
    const body = [marker[3]];
    i++;
    while (i < lines.length) {
      const line = lines[i];
      if (isBlank(line)) {
        // A blank line continues the item only when indented content follows.
        let next = i + 1;
        while (next < lines.length && isBlank(lines[next])) next++;
        if (next < lines.length && indent(lines[next]) >= contentIndent) {
          body.push(...lines.slice(i, next).map(() => ""));
          i = next;
          continue;
        }
        break;
      }
      if (indent(line) >= contentIndent) {
        body.push(line.slice(contentIndent));
      } else if (indent(line) > base && itemPattern.test(line)) {
        body.push(line.trimStart());
      } else if (!startsBlock(lines, i)) {
        body.push(line.trim()); // lazy continuation of the item's paragraph
      } else {
        break;
      }
      i++;
    }
    items.push(parseBlocks(body));
    // Items separated by a blank line stay in the same list.
    let next = i;
    while (next < lines.length && isBlank(lines[next])) next++;
    const following = next < lines.length ? itemPattern.exec(lines[next]) : null;
    if (following && following[1].length === base && /\d/.test(following[2]) === ordered) i = next;
    else break;
  }
  return {
    block: { type: "list", ordered, start: ordered ? Number.parseInt(first[2], 10) : 1, items },
    next: i,
  };
}

/** Maps a Markdown link target to a safe href, or null to render the text only. */
export function resolveHref(target: string): string | null {
  const url = target.trim();
  const sibling = /^(?:\.\/)?(privacy|terms)\.(en|ko)\.md(#[\w-]*)?$/.exec(url);
  if (sibling) return `/${sibling[2]}/${sibling[1]}${sibling[3] ?? ""}`;
  if (/^#[\w\p{L}-]+$/u.test(url)) return url;
  if (/^mailto:[^\s@<>]+@[^\s@<>]+$/i.test(url)) return url;
  try {
    const parsed = new URL(url);
    if (parsed.protocol === "https:" && !parsed.username && !parsed.password) return parsed.href;
  } catch {
    // not an absolute URL
  }
  return null;
}

const inlinePattern = /\*\*(.+?)\*\*|`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)/g;

export function renderInline(text: string, keyPrefix = "i"): ReactNode[] {
  const nodes: ReactNode[] = [];
  let last = 0;
  let index = 0;
  for (const match of text.matchAll(inlinePattern)) {
    const at = match.index ?? 0;
    if (at > last) nodes.push(text.slice(last, at));
    const key = `${keyPrefix}-${index++}`;
    if (match[1] !== undefined) {
      nodes.push(createElement("strong", { key }, renderInline(match[1], key)));
    } else if (match[2] !== undefined) {
      nodes.push(createElement("code", { key }, match[2]));
    } else {
      const href = resolveHref(match[4]);
      const label = renderInline(match[3], key);
      nodes.push(href ? createElement("a", { key, href }, label) : createElement("span", { key }, label));
    }
    last = at + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function plainText(text: string): string {
  return text.replace(/\*\*(.+?)\*\*/g, "$1").replace(/`([^`]+)`/g, "$1").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1");
}

function slugger() {
  const seen = new Map<string, number>();
  return (text: string) => {
    const base = plainText(text).toLowerCase().normalize("NFC")
      .replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "") || "section";
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    return count ? `${base}-${count + 1}` : base;
  };
}

/** Renders Markdown source as React elements. */
export function renderMarkdown(source: string): ReactNode {
  const slug = slugger();
  const renderBlocks = (blocks: Block[], prefix: string): ReactNode[] =>
    blocks.map((block, index) => {
      const key = `${prefix}-${index}`;
      switch (block.type) {
        case "heading":
          return createElement(
            `h${block.level}`,
            { key, id: block.level > 1 ? slug(block.text) : undefined },
            renderInline(block.text, key),
          );
        case "paragraph":
          return createElement("p", { key }, renderInline(block.text, key));
        case "rule":
          return createElement("hr", { key });
        case "blockquote":
          return createElement("blockquote", { key }, renderBlocks(block.children, key));
        case "table":
          return createElement(
            "div",
            { key, className: "table-scroll" },
            createElement(
              "table",
              null,
              createElement("thead", null, createElement("tr", null,
                block.header.map((cell, column) =>
                  createElement("th", { key: column, scope: "col" }, renderInline(cell, `${key}-h${column}`))))),
              createElement("tbody", null, block.rows.map((row, rowIndex) =>
                createElement("tr", { key: rowIndex }, row.map((cell, column) =>
                  createElement("td", { key: column }, renderInline(cell, `${key}-${rowIndex}-${column}`)))))),
            ),
          );
        case "list":
          return createElement(
            block.ordered ? "ol" : "ul",
            { key, start: block.ordered && block.start !== 1 ? block.start : undefined },
            block.items.map((item, itemIndex) => {
              const itemKey = `${key}-${itemIndex}`;
              // Tight list: the first paragraph renders inline in the item.
              const [head, ...rest] = item;
              return createElement(
                "li",
                { key: itemIndex },
                head?.type === "paragraph"
                  ? [...renderInline(head.text, `${itemKey}-p`), ...renderBlocks(rest, itemKey)]
                  : renderBlocks(item, itemKey),
              );
            }),
          );
      }
    });
  return renderBlocks(parseMarkdown(source), "b");
}
