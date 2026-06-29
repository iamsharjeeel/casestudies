export default function HeroVideo() {
  return (
    <>
      {/* TODO: Replace with real gym video asset — women training/managing in gym, warm cinematic grade */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ background: '#1A1A1A' }}
        aria-hidden="true"
      >
        <source src="/videos/gym-hero.mp4" type="video/mp4" />
      </video>
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/55" />
    </>
  )
}
