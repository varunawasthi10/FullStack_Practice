export default function Header({ schoolName, userName, showStudents, onToggleStudents }) {
  return (
    <header className="header">
      <div>
        <p className="header__label">Academic Dashboard</p>
        <p className="header__title">{schoolName}</p>
      </div>
      <div className="header__actions">
        <span className="header__user">Welcome, {userName}</span>
        <button className="header__button" type="button" onClick={onToggleStudents}>
          {showStudents ? 'Hide students' : 'Show students'}
        </button>
      </div>
    </header>
  );
}