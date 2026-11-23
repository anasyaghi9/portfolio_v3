/**
 * Renders a string with **highlighted** segments as word-by-word masked reveal.
 * Each word is wrapped so it can slide up from behind a mask (data-a="mask").
 */
export default function Rich({ text, startIndex = 0 }) {
  const tokens = [];
  let trail = false; // previous segment ended with whitespace
  text.split('**').forEach((seg, si) => {
    const hl = si % 2 === 1;
    const lead = /^\s/.test(seg) || trail;
    trail = /\s$/.test(seg);
    seg
      .split(/\s+/)
      .filter(Boolean)
      .forEach((w, wi) => tokens.push({ w, hl, space: wi > 0 || (lead && tokens.length > 0) }));
  });
  return (
    <span className="words">
      {tokens.map((tk, i) => (
        <span key={i}>
          {tk.space ? ' ' : ''}
          <span className="word">
            <span data-a="mask" className={tk.hl ? 'hl' : undefined} style={{ '--i': startIndex + i, '--step': '70ms' }}>
              {tk.w}
            </span>
          </span>
        </span>
      ))}
    </span>
  );
}
