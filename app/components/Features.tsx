export default function Features() {
  return (
    <section className="relative w-full py-10 px-4" style={{ backgroundColor: "#F2F2F2" }}>
      <div className="relative w-full max-w-6xl mx-auto">
        {/* Background Image - Centered with margins */}
        <div className="relative flex justify-center">
          <img
            src="/background.png"
            alt="Background"
            className="w-full max-w-4xl h-auto"
          />

          {/* Left Section - People - Overlapping background */}
          <img
            src="/left.svg"
            alt="Left section with people"
            className="absolute left-[-150px] top-1/2 -translate-y-1/2 w-auto h-auto z-10"
            style={{ maxWidth: '700px', transform: 'translateY(-5%)' }}
          />

          {/* Click Icon - Slightly left, smaller */}
          <img
            src="/click.png"
            alt="Click icon"
            className="absolute right-[140px] top-[20px] w-auto h-auto z-10"
            style={{ maxWidth: '65px' }}
          />

          {/* Right Bottom - Chart */}
          <img
            src="/right-bottom.svg"
            alt="Right bottom chart"
            className="absolute right-0 bottom-[20px] w-auto h-auto z-10"
            style={{ maxWidth: '450px' }}
          />
        </div>
      </div>
    </section>
  );
}

