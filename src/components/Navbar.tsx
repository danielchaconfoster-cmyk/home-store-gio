'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from '../styles/Navbar.module.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className={`${styles.nav} glass`}>
      <div className={`${styles.container} container`}>
        <Link href="/" className={styles.logoContainer}>
          <Image 
            src="/logo.png" 
            alt="Gio Store Logo" 
            width={120} 
            height={40} 
            className={styles.logo}
            priority
          />
        </Link>

        {/* Desktop Menu */}
        <div className={styles.links}>
          <Link href="#inicio" className={styles.link}>Inicio</Link>
          <Link href="#productos" className={styles.link}>Catálogo</Link>
          <Link href="#sobre-nosotros" className={styles.link}>Sobre Nosotros</Link>
          <Link href="https://wa.me/56978401207" target="_blank" className={`${styles.btn} animate-pulse-glow`}>
            <span>WhatsApp Directo</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className={styles.mobileBtn} 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          <div className={`${styles.bar} ${isOpen ? styles.barOpen : ''}`} />
          <div className={`${styles.bar} ${isOpen ? styles.barOpen : ''}`} />
          <div className={`${styles.bar} ${isOpen ? styles.barOpen : ''}`} />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className={`${styles.mobileMenu} glass`}>
          <Link href="#inicio" className={styles.mobileLink} onClick={() => setIsOpen(false)}>Inicio</Link>
          <Link href="#productos" className={styles.mobileLink} onClick={() => setIsOpen(false)}>Catálogo</Link>
          <Link href="#sobre-nosotros" className={styles.mobileLink} onClick={() => setIsOpen(false)}>Sobre Nosotros</Link>
          <Link 
            href="https://wa.me/56978401207" 
            target="_blank" 
            className={styles.mobileAction}
            onClick={() => setIsOpen(false)}
          >
            Contacto WhatsApp
          </Link>
        </div>
      )}
    </nav>
  );
}
