export default function Navbar({ onSelect, current }) {
  return (
    <nav className="navbar">
      <ul className="navbar-links">
        {["acasă", "servicii", "contact", "programare"].map((sec) => (
          <li key={sec}>
            <button
              type="button"                 // <--- IMPORTANT
              className={current === sec ? "active" : ""}
              onClick={() => onSelect(sec)}
            >
              {sec.charAt(0).toUpperCase() + sec.slice(1)}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
