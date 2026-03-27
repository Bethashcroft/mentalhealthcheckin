interface HeaderProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

function Header({ darkMode, onToggleDarkMode }: HeaderProps) {
  return (
    <header className="header">
      <div className="header-content">
        <span className="header-icon">🧠</span>
        <div>
          <h1>Mental Health Check-In</h1>
          <p className="header-tagline">
            Track your mood. Understand your patterns. Be kind to yourself.
          </p>
        </div>
      </div>
      <button
        className="dark-mode-toggle"
        onClick={onToggleDarkMode}
        aria-label="Toggle dark mode"
      >
        {" "}
        {darkMode ? "☀️" : "🌙"}
      </button>
    </header>
  );
}

export default Header;
