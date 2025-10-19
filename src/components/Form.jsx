import React, { useState } from "react";
import styles from "./Form.module.css";
import ContactsList from "./ContactsList";
import Alert from "./Alert";
import inputs from "../constants/inputs";
import generateId from "../constants/generateId";
import SearchBox from "./SearchBox";

function Form() {
  const [contact, setContact] = useState([]);
  const [editingContact, setEditingContact] = useState(null);
  const [alert, setAlert] = useState("");
  const [search, setSearch] = useState("");
  const [selectedContacts, setSelectedContacts] = useState([]);
  const [form, setForm] = useState({
    id: "",
    name: "",
    lastName: "",
    email: "",
    phone: "",
  });
  const changeHandler = (event) => {
    const { name, value } = event.target;
    setForm((form) => ({ ...form, [name]: value }));
  };
  const addHandler = (event) => {
    event.preventDefault();
    if (!form.name || !form.lastName || !form.email || !form.phone) {
      setAlert("Please fill in all fields");
      return;
    }
    setAlert("");

    if (editingContact) {
      const updatedContacts = contact.map((contact) =>
        contact.id === editingContact.id ? { ...form, id: contact.id } : contact
      );
      setContact(updatedContacts);
      setEditingContact(null);
    } else {
      const newContact = { ...form, id: generateId() };
      setContact((contact) => [...contact, newContact]);
    }

    setForm({
      name: "",
      lastName: "",
      email: "",
      phone: "",
    });
  };
  const filteredContacts = contact.filter((contact) =>
    `${contact.name} ${contact.lastName} ${contact.email} ${contact.phone}`
      .toLowerCase()
      .includes(search)
  );
  const deleteHandler = (id) => {
    const newContact = contact.filter((contact) => contact.id !== id);
    setContact(newContact);
  };

  const editHandler = (contact) => {
    setEditingContact(contact);
    setForm(contact);
  };
  const toggleSelect = (id) => {
    setSelectedContacts((prev) =>
      prev.includes(id)
        ? prev.filter((selectedId) => selectedId !== id)
        : [...prev, id]
    );
  };
  const deleteSelected = () => {
    setContact((prev) => prev.filter((c) => !selectedContacts.includes(c.id)));
    setSelectedContacts([]);
  };

  return (
    <>
      <div className={styles.container}>
        <form className={styles.form}>
          <div className={styles.wrapper}>
            {inputs.map((input, index) => (
              <input
                key={index}
                type={input.type}
                name={input.name}
                placeholder={input.placeholder}
                value={form[input.name]}
                onChange={changeHandler}
              />
            ))}
          </div>
          <button className={styles.btn} onClick={addHandler}>
            {editingContact ? "Save changes" : " Add Contact"}
          </button>
        </form>

        <div>{alert && <Alert message={alert} />}</div>
      </div>

      <SearchBox search={search} setSearch={setSearch} />
      <ContactsList
        contacts={filteredContacts}
        deleteHandler={deleteHandler}
        editHandler={editHandler}
        isSearching={search.length > 0}
        toggleSelect={toggleSelect}
        selectedContacts={selectedContacts}
      />
      {contact.length > 0 && (
        <button
          onClick={deleteSelected}
          disabled={selectedContacts.length === 0}>
          Delete Selected
        </button>
      )}
    </>
  );
}

export default Form;
