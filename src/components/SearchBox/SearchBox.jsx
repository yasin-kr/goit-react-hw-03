import { useId } from 'react';
import css from './SearchBox.module.css';

const SearchBox = ({ search, onUpdate }) => {
  const searchId = useId();
  return (
    <div className={css.searchBox}>
      <label className={css.label} htmlFor={searchId}>
        Find contacts by name
      </label>
      <input
        className={css.input}
        type="text"
        value={search}
        id={searchId}
        onChange={(e) => onUpdate(e.target.value)}
      />
    </div>
  );
};

export default SearchBox;
