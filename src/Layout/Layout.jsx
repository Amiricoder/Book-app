import styles from "./Layout.module.css";
function Layout({children}) {
  return (
    <>
      <header className={styles.header}>
        <h1>Book App</h1>
        <p><a href="#">Link</a> | React.js Full Course</p>
      </header>
      {children}
      <footer className={styles.footer}>
        <h2>Developed by M.E.Amiri</h2>
      </footer>
    </>
  );
}

export default Layout;
