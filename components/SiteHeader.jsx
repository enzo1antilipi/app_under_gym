import styles from './SiteHeader.module.css'; /*CSS con los estilos y modificaciones*/
import SiteBody from './admin/estadisticas/StatsSummary.jsx'; /*importando el componente SiteBody para mostrar las estadisticas*/
import Link from "next/link";

/*configuraciones de telefono*/
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0" />
</head>

export default function SiteHeader() {
  return <header className={styles.header}>
    
    <img className={styles.logo} src="/logo.png" alt="Logo"/>
    
    <strong className={styles.title}>
      UnderGym
    </strong>

    <h2 className={styles.subtitle}>
      Patrocinado por: Aventrix
    </h2>

    <h3 className={styles.stats}>
      <Link class="nav-link" href="./admin/stats">Stats</Link>
    </h3>

  </header>; 
} 
