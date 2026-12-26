/** Renders the word between asterisks in the accent colour. */
export function Accent({ children }: { children: string }) {
  return (
    <>
      {children
        .split("*")
        .map((part, i) => (i % 2 ? <span key={i} className="text-accent">{part}</span> : part))}
    </>
  );
}
