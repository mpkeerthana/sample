import Image from "next/image";

export default function Navbar({ isLight, onToggleTheme }) {
  return (
    <nav className="navbar">
      <a href="#" className="brand">
        <Image
          src="/logo.png"
          alt="The Porch logo"
          className="logo"
          width={52}
          height={52}
          priority
        />
        <span>Brass Tumbler</span>
      </a>
      <div className="nav-links">
        <a href="#menu">Menu</a>
        <a href="#hours">Hours &amp; Roastery</a>
        <button
          type="button"
          id="theme-toggle"
          className="theme-toggle"
          aria-pressed={isLight}
          onClick={onToggleTheme}
        >
          {isLight ? "☾ Dark" : "☼ Light"}
        </button>
      </div>
    </nav>
  );
}
