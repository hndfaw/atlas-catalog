interface TagPillProps {
  label: string;
  tone?: 'default' | 'warning' | 'quiet';
}

export function TagPill({ label, tone = 'default' }: TagPillProps) {
  return <span className={`tag-pill tag-pill--${tone}`}>{label}</span>;
}
