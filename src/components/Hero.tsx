import Link from 'next/link';
import styles from '../styles/Hero.module.css';

export default function Hero() {
  return (
    <section id="inicio" className={styles.hero}>
      <div className={styles.gridOverlay} />
      <div className={`${styles.container} container animate-fade-in`}>
        <div className={styles.content}>
          <span className={styles.tagline}>Exclusividad y Diseño para tu Espacio</span>
          <h1 className={styles.title}>
            Lleva tu Hogar al <span className={styles.highlight}>Siguiente Nivel</span>
          </h1>
          <p className={styles.description}>
            Descubre nuestra cuidada colección de artículos premium que combinan diseño de vanguardia, tecnología inteligente y un estilo impecable para tu vida diaria.
          </p>
          <div className={styles.actions}>
            <Link href="#productos" className={styles.primaryBtn}>
              Ver Catálogo
            </Link>
            <Link 
              href="https://wa.me/56978685664?text=Hola!%20Me%20interesa%20conocer%20los%20artículos%20de%20hogar%20y%20tecnología" 
              target="_blank" 
              className={styles.secondaryBtn}
            >
              Consultar por WhatsApp
            </Link>
          </div>
        </div>

        {/* Feature stats */}
        <div className={styles.stats}>
          <div className={`${styles.statCard} glass glow-card`}>
            <span className={styles.statNum}>+500</span>
            <span className={styles.statLabel}>Hogares Felices</span>
          </div>
          <div className={`${styles.statCard} glass glow-card`}>
            <span className={styles.statNum}>24h</span>
            <span className={styles.statLabel}>Soporte Personalizado</span>
          </div>
          <div className={`${styles.statCard} glass glow-card`}>
            <span className={styles.statNum}>100%</span>
            <span className={styles.statLabel}>Calidad Premium</span>
          </div>
        </div>
      </div>
    </section>
  );
}
