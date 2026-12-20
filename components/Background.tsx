import Dither from "@/components/Dither";

// Full-screen animated dither behind everything, tuned for the dark theme:
// soft gray waves on near-black, kept dim so text stays readable. The mouse
// "erases" a patch of the pattern as it moves; clicks send out a ripple.
export default function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
      <Dither
        backgroundColor="#0b0b0d"
        // Explicit dark-gray steps (darkest → lightest) keep the pattern subtle.
        palette={["#0b0b0d", "#141417", "#1d1d22", "#2a2a30", "#3a3a42"]}
        pixelSize={2}
        ditherMode="bayer"
        waveSpeed={0.03}
        waveFrequency={3}
        waveAmplitude={0.3}
        scale={1.1}
        contrast={1}
        brightness={0}
        enableMouseInteraction
        mouseEffect="erase"
        mouseRadius={0.3}
        clickRipple
        intro={false}
      />
    </div>
  );
}
