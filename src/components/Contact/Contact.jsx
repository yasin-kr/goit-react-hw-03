import { FaPhoneAlt } from 'react-icons/fa';
import { IoMdPerson } from 'react-icons/io';
import css from './Contact.module.css';

const Contact = ({ data: { id, name, number }, onDelete }) => {
  return (
    <div className={css.card}>
      <div className={css.info}>
        <div className={css.row}>
          <IoMdPerson className={css.icon} />
          <p className={css.name}>{name}</p>
        </div>
        <div className={css.row}>
          <FaPhoneAlt className={css.icon} />
          <p className={css.number}>{number}</p>
        </div>
      </div>
      <button className={css.button} onClick={() => onDelete(id)}>
        Delete
      </button>
    </div>
  );
};

export default Contact;
