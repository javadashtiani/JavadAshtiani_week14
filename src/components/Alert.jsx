import React from "react";
import styles from "./Alert.module.css"
function Alert({ message }) {
  return <div className={styles.container}>{message}</div>;
}

export default Alert;
