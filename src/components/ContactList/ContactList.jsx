import Contact from '../Contact/Contact.jsx';
import css from './ContactList.module.css';

const ContactList = ({ visible, onDelete }) => {
  return (
    <ul className={css.list}>
      {visible.map((item) => (
        <li className={css.item} key={item.id}>
          <Contact data={item} onDelete={onDelete} />
        </li>
      ))}
    </ul>
  );
};

export default ContactList;
