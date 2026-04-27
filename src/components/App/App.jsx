import ContactForm from '../ContactForm/ContactForm.jsx';
import SearchBox from '../SearchBox/SearchBox.jsx';
import ContactList from '../ContactList/ContactList.jsx';
import { useEffect, useState } from 'react';
import css from './App.module.css';

const contactsList = [
  { id: 'id-1', name: 'Rosie Simpson', number: '459-12-56' },
  { id: 'id-2', name: 'Hermione Kline', number: '443-89-12' },
  { id: 'id-3', name: 'Eden Clements', number: '645-17-79' },
  { id: 'id-4', name: 'Annie Copeland', number: '227-91-26' },
];

function App() {
  const [contact, setContact] = useState(() => {
    const savedContacts = localStorage.getItem('contacts');

    if (savedContacts !== null) {
      return JSON.parse(savedContacts);
    }

    return contactsList;
  });

  const [search, setSearch] = useState('');

  useEffect(() => {
    localStorage.setItem('contacts', JSON.stringify(contact));
  }, [contact]);

  const deleteContact = (contactId) => {
    setContact((prev) => {
      return prev.filter((item) => item.id !== contactId);
    });
  };

  const visibleContact = contact.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const addContact = (newContact) => {
    setContact((prev) => {
      return [newContact, ...prev];
    });
  };

  return (
    <div className={css.page}>
      <main className={css.phonebook}>
        <div className={css.header}>
          <p className={css.eyebrow}>Personal contacts</p>
          <h1 className={css.title}>Phonebook</h1>
        </div>
        <ContactForm onAdd={addContact} />
        <SearchBox search={search} onUpdate={setSearch} />
        <ContactList onDelete={deleteContact} visible={visibleContact} />
      </main>
    </div>
  );
}

export default App;
