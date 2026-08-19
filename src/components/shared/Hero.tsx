export default function Hero() {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-[#292C2D]">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover brightness-90"
      >
        <source
          src="https://assets.mixkit.co/videos/preview/mixkit-welder-working-with-sparks-flying-in-a-factory-41584-large.mp4"
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>

      {/* Subtle overlay gradient for transparent navbar contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/40 pointer-events-none" />
    </section>
  );
}
