import styles from "./Menu.module.css";

function Menu() {
  return (
    <nav className={styles.navegacao}>
      <a href="#">Sobre Mim</a>
      <a href="#">Contato</a>
      <a href="#">Projetos</a>
    </nav>
  );
}

export default Menu;