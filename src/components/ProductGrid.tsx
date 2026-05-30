import ProductCard from './ProductCard';
import styles from '../styles/ProductGrid.module.css';

const PRODUCTS = [
  {
    name: 'Lámpara de Escritorio Inteligente',
    description: 'Diseño nórdico minimalista con control de brillo táctil, múltiples tonalidades de luz y protección ocular avanzada de última tecnología.',
    price: '$35.000 CLP',
    originalPrice: '$49.990 CLP',
    image: '/desk_lamp.png',
    tag: 'OFERTA ESTRELLA',
    whatsappText: '¡Hola! Estoy muy interesado en comprar la Lámpara de Escritorio Inteligente Premium que vi en la web por $35.000 CLP. ¿Tienen unidades disponibles?'
  },
  {
    name: 'Humidificador Ultrasónico de Madera',
    description: 'Difusor de aromas ultrasónico con acabado en madera noble. Aporta humedad, estilo y una atmósfera relajante y purificada a tus espacios.',
    price: '$24.990 CLP',
    originalPrice: '$32.990 CLP',
    image: '/diffuser.png',
    tag: 'NUEVO',
    whatsappText: '¡Hola! Me interesa mucho el Humidificador Ultrasónico de Madera por $24.990 CLP. ¿Me podrían dar detalles de las esencias disponibles y envíos?'
  },
  {
    name: 'Set de Tazas de Cerámica Mate',
    description: 'Juego de 4 tazas de cerámica artesanal con acabado mate texturizado, montadas sobre una elegante bandeja de madera noble. Un detalle minimalista.',
    price: '$18.990 CLP',
    image: '/mugs.png',
    tag: 'MÁS VENDIDO',
    whatsappText: '¡Hola! Quisiera comprar el Set de Tazas de Cerámica Mate que vi en su catálogo web por $18.990 CLP. ¿Cómo realizo el pago y despacho?'
  }
];

export default function ProductGrid() {
  return (
    <section id="productos" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <span className={styles.sub}>Nuestra Colección Seleccionada</span>
          <h2 className={styles.title}>Artículos de Vanguardia para tu Hogar</h2>
          <p className={styles.desc}>
            Cada pieza ha sido elegida minuciosamente para ofrecerte la combinación perfecta entre funcionalidad inteligente y estética minimalista premium.
          </p>
        </div>

        <div className={styles.grid}>
          {PRODUCTS.map((prod, index) => (
            <ProductCard 
              key={index}
              name={prod.name}
              description={prod.description}
              price={prod.price}
              originalPrice={prod.originalPrice}
              image={prod.image}
              whatsappText={prod.whatsappText}
              tag={prod.tag}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
