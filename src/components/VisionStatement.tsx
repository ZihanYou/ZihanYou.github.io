const lines = [
  ["Building ", { key: "generalizable", text: "generalizable" }, " ", { key: "systems", text: "AI systems" }],
  ["that ", { key: "reason", text: "reason" }, ", ", { key: "learn", text: "learn" }, ", and ", { key: "act", text: "act" }],
  ["in the ", { key: "world", text: "physical world" }, "."],
] as const;

type Piece = string | { key: string; text: string };

/** The public sentence, unchanged. Line breaks and keyword marks are presentation only. */
const sentence = "Building generalizable AI systems that reason, learn, and act in the physical world.";

function piecesText(pieces: readonly Piece[]) {
  return pieces.map((piece) => (typeof piece === "string" ? piece : piece.text)).join("");
}

export function VisionStatement({ text }: { text: string }) {
  const shaped = lines.map((line) => piecesText(line)).join(" ");
  if (text !== sentence || shaped !== sentence) return <p className="vision">{text}</p>;
  return (
    <p className="vision">
      {lines.map((line, index) => (
        <span key={index} className="vision-line">
          {line.map((piece, pieceIndex) =>
            typeof piece === "string" ? (
              <span key={pieceIndex}>{piece}</span>
            ) : (
              <Keyword key={piece.key} id={piece.key}>
                {piece.text}
              </Keyword>
            ),
          )}
          {index < lines.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}

function Keyword({ id, children }: { id: string; children: string }) {
  return (
    <span className={`vision-key vision-key-${id}`} tabIndex={0}>
      {children}
      <Art id={id} />
    </span>
  );
}

function Art({ id }: { id: string }) {
  return (
    <svg className="vision-key-art" viewBox="0 0 72 32" aria-hidden="true">
      {id === "generalizable" ? <Generalizable /> : null}
      {id === "systems" ? <Systems /> : null}
      {id === "reason" ? <Reason /> : null}
      {id === "learn" ? <Learn /> : null}
      {id === "act" ? <Act /> : null}
      {id === "world" ? <World /> : null}
    </svg>
  );
}

function Generalizable() {
  return (
    <>
      <rect className="vk-fill vk-seed" x="30" y="10" width="12" height="12" rx="2" />
      <rect className="vk-fill vk-copy vk-left" x="30" y="10" width="12" height="12" rx="2" />
      <rect className="vk-fill vk-copy vk-right" x="30" y="10" width="12" height="12" rx="2" />
    </>
  );
}

function Systems() {
  return (
    <>
      <path className="vk-stroke vk-link vk-link-a" d="M16 22 H32" />
      <path className="vk-stroke vk-link vk-link-b" d="M40 22 H56" />
      <circle className="vk-fill vk-node" cx="16" cy="22" r="3.5" />
      <circle className="vk-fill vk-node" cx="36" cy="12" r="3.5" />
      <circle className="vk-fill vk-node" cx="56" cy="22" r="3.5" />
      <path className="vk-stroke vk-link vk-link-c" d="M19 20 L33 14" />
      <path className="vk-stroke vk-link vk-link-d" d="M39 14 L53 20" />
    </>
  );
}

function Reason() {
  return (
    <>
      <circle className="vk-fill" cx="18" cy="20" r="3.5" />
      <path className="vk-stroke vk-branch" d="M22 20 H36" />
      <path className="vk-stroke vk-branch vk-branch-up" d="M36 20 L54 10" />
      <path className="vk-stroke vk-branch vk-branch-down" d="M36 20 L54 28" />
      <circle className="vk-fill vk-tip vk-tip-up" cx="54" cy="10" r="2.6" />
      <circle className="vk-fill vk-tip vk-tip-down" cx="54" cy="28" r="2.6" />
    </>
  );
}

function Learn() {
  return (
    <>
      <path className="vk-stroke vk-curve" d="M10 26 C22 26 24 8 40 8 S58 8 62 8" />
      <circle className="vk-fill vk-learner" cx="14" cy="25" r="3.2" />
    </>
  );
}

function Act() {
  return (
    <>
      <path className="vk-stroke" d="M12 16 H52" />
      <path className="vk-stroke vk-arrow" d="M46 10 L58 16 L46 22" />
    </>
  );
}

function World() {
  return (
    <>
      <path className="vk-stroke" d="M8 24 H64" />
      <rect className="vk-fill vk-block" x="30" y="12" width="12" height="12" rx="1.5" />
    </>
  );
}
