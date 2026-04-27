# goit-react-hw-03

Turkish version: [README.tr.md](README.tr.md)

## Project Overview

This project was prepared for the third React module homework of GoIT. It is a small phonebook application built with React and Vite.

The application allows users to add contacts, search contacts by name, delete saved contacts, and keep the contact list after refreshing the page by using local storage.

## Features

- React component-based structure
- Contact state stored in the root App component
- Contact form built with Formik
- Form validation with Yup
- New contact IDs generated with nanoid
- Case-insensitive contact search
- Delete contact functionality
- Local storage persistence
- CSS Modules for scoped component styling
- Responsive card layout

## Technologies Used

- React
- Vite
- JavaScript (ES6+)
- Formik
- Yup
- nanoid
- React Icons
- CSS Modules
- modern-normalize
- ESLint

## Project Structure

```txt
src/
  components/
    App/
    ContactForm/
    SearchBox/
    ContactList/
    Contact/
  index.css
  main.jsx
```

## Components

## App

Stores the contact list and search value. It also handles adding contacts, deleting contacts, filtering contacts, and syncing the contact list with localStorage.

## ContactForm

Contains the Formik form used to add a new contact. The form validates the name and number fields with Yup before submitting.

## SearchBox

Contains the controlled input used to filter contacts by name.

## ContactList

Receives the filtered contact array and renders a list of contact items.

## Contact

Displays a single contact with name, number, icons, and the Delete button.

## What Was Practiced

This homework was useful for practicing several core React concepts:

- splitting the interface into reusable components
- lifting state up to the App component
- passing data and event handlers through props
- working with controlled inputs
- rendering lists with stable keys
- filtering arrays based on user input
- using Formik for forms
- adding Yup validation
- using useEffect with localStorage
- organizing styles with CSS Modules

## Local Persistence

Contacts are stored in localStorage, so the saved list remains available after refreshing the page. If there is no saved contact list, the app starts with the default contacts.

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Lint

```bash
npm run lint
```

## Submission Checklist

- Vite project created
- Required components created
- Contacts stored in App state
- Contact list rendered with ContactList and Contact
- SearchBox implemented as a controlled input
- Case-insensitive filtering implemented
- ContactForm built with Formik
- Yup validation added
- New contacts added with id, name, and number
- Contact deletion implemented
- Contacts persisted with localStorage
- CSS Modules used for styling
- Project builds without errors

## Author

Prepared as a homework submission for the GoIT React module.
