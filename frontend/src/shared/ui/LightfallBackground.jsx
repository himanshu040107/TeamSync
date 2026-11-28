import Lightfall from "./lightfall/Lightfall.jsx";

const LightfallBackground = ({ className = "" }) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}
  >
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_22%_24%,rgba(99,102,241,0.22),transparent_42%),radial-gradient(ellipse_at_78%_72%,rgba(124,58,237,0.18),transparent_40%),linear-gradient(145deg,#17151d,#111016_62%,#19151e)]" />
    <Lightfall
      className="z-[1]"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      colors={["#6d55ad"]}
      backgroundColor="#94a3b8"
      speed={0.45}
      streakCount={2}
      streakWidth={0.8}
      twinkle={0.7}
      backgroundGlow={0.1}
      headGlow={0.05}
      bloom={0.55}
      mouseInteraction
      holdToWarp
      intro
      streakLength={1.1}
      density={0.6}
      glow={1.25}
      depth={0.5}
      zoom={2.6}
      mouseStrength={1.4}
      mouseRadius={0.65}
      lens={0.5}
      fade={0}
      lightMode
      dpr={1.25}
    />
    <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-[#141218]/10 via-transparent to-[#141218]/25" />
  </div>
);

export default LightfallBackground;
