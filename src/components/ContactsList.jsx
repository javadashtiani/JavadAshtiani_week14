import React from "react";
import ContactItem from "./ContactItem";
import styles from "./ContactList.module.css";

function ContactsList({ contacts, deleteHandler, isSearching, editHandler , toggleSelect , selectedContacts }) {
  return (
    <div className={styles.container}>
      <h3>ContactsList</h3>
      {contacts.length ? (
        <ul className={styles.contact}>
          {contacts.map((contact) => (
            <ContactItem
              data={contact}
              key={contact.id}
              editHandler={editHandler}
              deleteHandler={deleteHandler}
              toggleSelect={toggleSelect}
              selectedContacts={selectedContacts}
            />
          ))}
        </ul>
      ) : (
        <p className={styles.messages}>{isSearching ? "Not Contact found!" : "No Contacts yet!"}</p>
      )}
    </div>
  );
}

export default ContactsList;
