import Image from 'next/image';
import Link from 'next/link';
import styles from '../styles/Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="sobre-nosotros" className={styles.footer}>
      <div className={`${styles.container} container`}>
        <div className={styles.grid}>
          {/* Brand block */}
          <div className={styles.brand}>
            <Image 
              src="/logo.png" 
              alt="Gio Store Logo" 
              width={120} 
              height={40} 
              className={styles.logo}
            />
            <p className={styles.bio}>
              Llevando elegancia, diseño y tecnología inteligente a los espacios de tu vida cotidiana. Un servicio premium garantizado de principio a fin.
            </p>
          </div>

          {/* Quick links */}
          <div className={styles.linksBlock}>
            <h4 className={styles.title}>Navegación</h4>
            <Link href="#inicio" className={styles.link}>Inicio</Link>
            <Link href="#productos" className={styles.link}>Catálogo</Link>
            <Link href="#sobre-nosotros" className={styles.link}>Sobre Nosotros</Link>
          </div>

          {/* Contact block */}
          <div className={styles.contactBlock}>
            <h4 className={styles.title}>Contacto</h4>
            <p className={styles.contactText}>📍 Santiago, Chile</p>
            <p className={styles.contactText}>✉️ contacto@giostore.cl</p>
            <Link href="https://wa.me/56978401207" target="_blank" className={styles.waLink}>
              🟢 WhatsApp: +56 9 7840 1207
            </Link>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>
            &copy; {currentYear} Gio Store. Todos los derechos reservados.
          </p>
          <div className={styles.credits}>
            Diseñado con 💛 e Inteligencia Artificial
          </div>
        </div>
      </div>
    </footer>
  );
}
