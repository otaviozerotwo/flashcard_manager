import './styles.css';

const SearchField = ({ placeholder }) => (
  <input
    type='search'
    placeholder={placeholder}
    aria-label={placeholder}
    className='search-field'
  />
);

export default SearchField;
