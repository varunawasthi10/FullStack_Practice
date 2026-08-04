const sections = ['Overview', 'Students', 'Courses', 'Reports'];

export default function Sidebar({ activeSection, onSectionChange }) {
  return (
    <aside className="sidebar" aria-label="Dashboard navigation">
      <p className="sidebar__heading">Navigation</p>
      <nav>
        <ul className="sidebar__list">
          {sections.map((section) => (
            <li key={section}>
              <button
                type="button"
                className={activeSection === section ? 'sidebar__link sidebar__link--active' : 'sidebar__link'}
                aria-current={activeSection === section ? 'page' : undefined}
                onClick={() => onSectionChange(section)}
              >
                {section}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}