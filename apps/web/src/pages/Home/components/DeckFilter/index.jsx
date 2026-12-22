import './styles.css';

const DeckFilter = ({ 
  subjects = [], 
  selectedSubject = null,
  onSelectSubject  
}) => {
  const itemClass = (subject) =>
    `list-item${selectedSubject === subject ? ' list-item--selected' : ''}`;

  return (
    <nav className='nav'>
      <ul className='list'>
        <li>
          <button
            type='button'
            className={itemClass(null)}
            onClick={() => onSelectSubject(null)}
          >
            TODOS
          </button>
        </li>

        {subjects.map((subject) => (
          <li key={subject}>
            <button
              type='button'
              className={itemClass(subject)}
              onClick={() => onSelectSubject(subject)}
            >
              {subject}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default DeckFilter;