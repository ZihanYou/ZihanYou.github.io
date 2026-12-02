const captions: Record<string, string> = {
  language2drive: "Same scene, two instructions",
  "knowledge-externalization": "Lift out, forget, restore",
  "agents-last-exam": "Requirement in, object out",
  "samoe-vla": "Scene experts, one action",
  "spatial-agent-learning": "Guard, body, priority",
  "dual-priv": "Prune, then add noise",
  world4scorer: "Score the undriven plans",
  mobilewam: "Base and arm together",
  "li-auto": "Data into driving decisions",
  "tsinghua-air": "Models, benchmark, skills",
  caic: "Detect cars and lanes",
  "seu-3se": "Circuits for the robot",
};

export function ProjectSketch({ id }: { id: string }) {
  const caption = captions[id];
  if (!caption) return null;
  return (
    <figure className={`sketch sketch-${id}`}>
      <Sketch id={id} />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function ExperienceSketch({ id }: { id: string }) {
  return <ProjectSketch id={id} />;
}

function Sketch({ id }: { id: string }) {
  if (id === "language2drive") {
    return (
      <svg viewBox="0 0 280 56" aria-hidden="true">
        <path className="sk-lane" d="M36 18 H250" />
        <path className="sk-lane" d="M36 40 H250" />
        <text className="sk-label" x="8" y="22">A</text>
        <text className="sk-label" x="8" y="44">B</text>
        <circle className="sk-dot sk-go" cx="246" cy="18" r="4.5" />
        <circle className="sk-dot sk-stop" cx="150" cy="40" r="4.5" />
        <path className="sk-miss" d="M168 34 l8 12 M176 34 l-8 12" />
      </svg>
    );
  }
  if (id === "knowledge-externalization") {
    return (
      <svg viewBox="0 0 280 56" aria-hidden="true">
        <rect className="sk-box" x="28" y="14" width="78" height="28" rx="5" />
        <rect className="sk-box" x="174" y="14" width="78" height="28" rx="5" />
        <text className="sk-label" x="46" y="32">weights</text>
        <text className="sk-label" x="190" y="32">memory</text>
        <rect className="sk-token" x="196" y="20" width="16" height="16" rx="3" />
      </svg>
    );
  }
  if (id === "agents-last-exam") {
    return (
      <svg viewBox="0 0 280 56" aria-hidden="true">
        <path className="sk-lane" d="M24 18 H58 M24 28 H52 M24 38 H46" />
        <path className="sk-lane" d="M78 28 H118" />
        <rect className="sk-box sk-object" x="132" y="12" width="32" height="32" rx="4" />
        <path className="sk-check" d="M188 30 l8 8 16-18" />
      </svg>
    );
  }
  if (id === "samoe-vla") {
    return (
      <svg viewBox="0 0 280 56" aria-hidden="true">
        <circle className="sk-dot sk-expert sk-e1" cx="48" cy="14" r="6" />
        <circle className="sk-dot sk-expert sk-e2" cx="48" cy="28" r="6" />
        <circle className="sk-dot sk-expert sk-e3" cx="48" cy="42" r="6" />
        <circle className="sk-box" cx="168" cy="28" r="12" />
        <path className="sk-lane sk-action" d="M184 28 H236" />
        <path className="sk-lane" d="M228 22 l8 6 -8 6" />
      </svg>
    );
  }
  if (id === "spatial-agent-learning") {
    return (
      <svg viewBox="0 0 280 56" aria-hidden="true">
        <rect className="sk-bar sk-b1" x="36" y="8" width="150" height="10" rx="3" />
        <rect className="sk-bar sk-b2" x="36" y="23" width="150" height="10" rx="3" />
        <rect className="sk-bar sk-b3" x="36" y="38" width="150" height="10" rx="3" />
        <text className="sk-label" x="196" y="17">guard</text>
        <text className="sk-label" x="196" y="32">body</text>
        <text className="sk-label" x="196" y="47">priority</text>
      </svg>
    );
  }
  if (id === "dual-priv") {
    return (
      <svg viewBox="0 0 280 56" aria-hidden="true">
        <rect className="sk-chip sk-c1" x="28" y="18" width="22" height="20" rx="3" />
        <rect className="sk-chip sk-c2" x="58" y="18" width="22" height="20" rx="3" />
        <rect className="sk-chip sk-c3" x="88" y="18" width="22" height="20" rx="3" />
        <rect className="sk-chip sk-c4" x="118" y="18" width="22" height="20" rx="3" />
        <rect className="sk-chip sk-drop" x="148" y="18" width="22" height="20" rx="3" />
        <rect className="sk-chip sk-drop" x="178" y="18" width="22" height="20" rx="3" />
        <path className="sk-noise" d="M220 16 v8 M232 14 v14 M244 18 v6" />
      </svg>
    );
  }
  if (id === "world4scorer") {
    return (
      <svg viewBox="0 0 280 56" aria-hidden="true">
        <path className="sk-lane" d="M24 40 C80 40 90 16 150 16" />
        <path className="sk-ghost" d="M24 40 C90 40 100 28 160 28" />
        <path className="sk-ghost" d="M24 40 C70 40 120 48 170 46" />
        <circle className="sk-dot" cx="150" cy="16" r="4" />
        <text className="sk-score sk-s1" x="168" y="24">0.8</text>
        <text className="sk-score sk-s2" x="178" y="50">0.3</text>
      </svg>
    );
  }
  if (id === "mobilewam") {
    return (
      <svg viewBox="0 0 280 56" aria-hidden="true">
        <rect className="sk-base" x="70" y="34" width="46" height="12" rx="3" />
        <circle className="sk-dot" cx="80" cy="48" r="3" />
        <circle className="sk-dot" cx="106" cy="48" r="3" />
        <path className="sk-arm" d="M93 34 V22 H124" />
        <circle className="sk-dot sk-grip" cx="124" cy="22" r="3.5" />
      </svg>
    );
  }
  if (id === "li-auto") {
    return (
      <svg viewBox="0 0 280 56" aria-hidden="true">
        <rect className="sk-chip sk-flow" x="24" y="20" width="18" height="16" rx="3" />
        <rect className="sk-chip sk-flow" x="50" y="20" width="18" height="16" rx="3" />
        <rect className="sk-chip sk-flow" x="76" y="20" width="18" height="16" rx="3" />
        <path className="sk-lane" d="M104 28 H150" />
        <path className="sk-lane sk-drive" d="M160 36 H236" />
        <path className="sk-lane" d="M228 30 l8 6 -8 6" />
      </svg>
    );
  }
  if (id === "tsinghua-air") {
    return (
      <svg viewBox="0 0 280 56" aria-hidden="true">
        <circle className="sk-dot sk-node" cx="70" cy="16" r="7" />
        <circle className="sk-dot sk-node" cx="140" cy="40" r="7" />
        <circle className="sk-dot sk-node" cx="210" cy="16" r="7" />
        <path className="sk-lane" d="M76 20 L134 36 M146 36 L204 20" />
        <text className="sk-label" x="58" y="8">model</text>
        <text className="sk-label" x="122" y="54">bench</text>
        <text className="sk-label" x="196" y="8">skill</text>
      </svg>
    );
  }
  if (id === "caic") {
    return (
      <svg viewBox="0 0 280 56" aria-hidden="true">
        <path className="sk-grid" d="M40 8 V48 M70 8 V48 M100 8 V48 M130 8 V48 M160 8 V48 M20 16 H170 M20 32 H170 M20 48 H170" />
        <rect className="sk-scan" x="78" y="18" width="36" height="22" rx="2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 280 56" aria-hidden="true">
      <rect className="sk-box" x="36" y="16" width="54" height="28" rx="4" />
      <path className="sk-trace" d="M48 24 H78 M48 32 H70 M48 40 H62" />
      <rect className="sk-base sk-bot" x="150" y="30" width="52" height="14" rx="3" />
      <circle className="sk-dot" cx="164" cy="46" r="3" />
      <circle className="sk-dot" cx="188" cy="46" r="3" />
    </svg>
  );
}
