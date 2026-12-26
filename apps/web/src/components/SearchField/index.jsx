import './styles.css';

const SearchField = ({ value, onChange }) => (
  <input
    type='search'
    placeholder='Buscar por tema ou deck'
    aria-label='Buscar por tema ou deck'
    className='search-field'
    value={value}
    onChange={onChange}
  />
);

export default SearchField;
