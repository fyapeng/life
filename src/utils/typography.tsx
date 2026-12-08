import type { ReactNode } from 'react';

function wrapTail(text: string): ReactNode {
  const trimmed = text.trimEnd();
  if (trimmed.length < 10) return text;
  // Preserve pure ASCII trailing words without unexpected breaks
  if (/^[\x00-\x7F]+$/.test(trimmed.slice(-4))) return text;
  const trailingSpace = text.slice(trimmed.length);
  const head = trimmed.slice(0, -4);
  const tail = trimmed.slice(-4);
  return (
    <>
      {head}
      <span className="whitespace-nowrap">{tail}</span>
      {trailingSpace}
    </>
  );
}

/**
 * Bind the final 4 characters (including trailing punctuation) so CJK prose
 * does not leave a 1-2 character widow/orphan on its final line.
 */
export function noWidow(nodes: ReactNode): ReactNode {
  if (typeof nodes === 'string') {
    return wrapTail(nodes);
  }
  if (Array.isArray(nodes) && nodes.length > 0) {
    const last = nodes[nodes.length - 1];
    if (typeof last === 'string') {
      const next = [...nodes];
      next[next.length - 1] = wrapTail(last);
      return next;
    }
  }
  return nodes;
}
