interface HighlightTextProps {
  text: string;
  query: string;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function HighlightText({ text, query }: HighlightTextProps) {
  const terms = query.trim().split(/\s+/).filter((term) => term.length >= 2);
  if (terms.length === 0) return text;

  const matcher = new RegExp(`(${terms.map(escapeRegExp).join('|')})`, 'gi');
  const matchedTerms = new Set(terms.map((term) => term.toLocaleLowerCase()));
  return text.split(matcher).map((part, index) => matchedTerms.has(part.toLocaleLowerCase())
    ? <mark className="search-highlight" key={`${index}-${part}`}>{part}</mark>
    : part);
}
