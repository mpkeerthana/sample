import Image from "next/image";

export default function Hero() {
  return (
    <header className="hero">
      <div className="hero-logo">
        <Image
          src="/logo.png"
          alt="The Porch, a place for people, est. 2016"
          width={324}
          height={324}
          priority
        />
      </div>
      <h1>Small-batch roasts, poured to order.</h1>
      <p>
        Single-origin espresso, slow-steeped cold brew, and warm cardamom pastries
        from our corner roastery—ready for counter pickup or table service.
      </p>
      <a href="#menu" className="btn">
        Explore the Menu
      </a>
    </header>
  );
}
