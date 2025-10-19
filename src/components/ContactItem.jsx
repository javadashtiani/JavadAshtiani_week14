import React from "react";
import styles from "./ContactItem.module.css"
function ContactItem({
  data,
  deleteHandler,
  editHandler,
  toggleSelect,
  selectedContacts,
}) {
  return (
    <li key={data.id} className={styles.item}>
      <input
        type="checkbox"
        checked={selectedContacts.includes(data.id)}
        onChange={() => toggleSelect(data.id)}
      />
      <p>
        {data.name} {data.lastName}
      </p>
      <p>
        <span>✉️</span> {data.email}
      </p>
      <p>
        <span>📞</span>
        {data.phone}
      </p>
      <button className={styles.edit} onClick={() => editHandler(data)}> ✏️</button>
      <button onClick={() => deleteHandler(data.id)}>🗑️</button>
    </li>
  );
}

export default ContactItem;
