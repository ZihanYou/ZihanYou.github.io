const lines = [
  "Building generalizable AI systems",
  "that reason, learn, and act",
  "in the physical world.",
] as const;

/** The public sentence, unchanged. Line breaks are presentation only. */
const sentence = lines.join(" ");

export function VisionStatement({ text }: { text: string }) {
  if (text !== sentence) return <p className="vision">{text}</p>;
  return (
    <p className="vision">
      {lines.map((line, index) => (
        <span key={line} className={index === 1 ? "vision-line vision-line-act" : "vision-line"}>
          {line}
          {index < lines.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
