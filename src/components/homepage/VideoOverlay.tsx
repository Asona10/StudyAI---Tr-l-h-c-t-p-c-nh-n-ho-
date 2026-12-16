export function VideoOverlay() {
  return (
    <>
      {/* Directional vertical contrast scrim preserving ambient luminous center */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#101B2A]/80 via-[#101B2A]/35 to-[#101B2A]/95"
      />
      {/* Left-weighted editorial scrim for crisp text legibility on split screens */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#101B2A]/85 via-[#101B2A]/45 to-transparent"
      />
      {/* Subtle radial glow focus */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 65% 50% at 68% 45%, rgba(126, 185, 181, 0.12), transparent 72%)',
        }}
      />
    </>
  );
}
