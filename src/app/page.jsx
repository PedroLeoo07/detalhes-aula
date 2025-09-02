import styles from "./page.module.css";
import Link from "next/link";

export default function Home() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}> Aula página detalhes</h1>
      <ul>
        
          <Link href="/lista">Ir para a página de lista</Link>
      </ul>


  </div>
  );
}
