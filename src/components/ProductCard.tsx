import Image from 'next/image';
import Link from 'next/link';
import styles from '../styles/ProductCard.module.css';

interface ProductCardProps {
  name: string;
  description: string;
  price: string;
  originalPrice?: string;
  image: string;
  whatsappText: string;
  tag?: string;
}

export default function ProductCard({
  name,
  description,
  price,
  originalPrice,
  image,
  whatsappText,
  tag
}: ProductCardProps) {
  const encodedMessage = encodeURIComponent(whatsappText);
  const whatsappUrl = `https://wa.me/56978685664?text=${encodedMessage}`;

  return (
    <div className={`${styles.card} glass glow-card`}>
      {tag && <span className={styles.tag}>{tag}</span>}
      <div className={styles.imageWrapper}>
        <Image 
          src={image} 
          alt={name} 
          fill
          className={styles.image}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className={styles.content}>
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.description}>{description}</p>
        <div className={styles.priceRow}>
          <div className={styles.priceContainer}>
            {originalPrice && <span className={styles.originalPrice}>{originalPrice}</span>}
            <span className={styles.price}>{price}</span>
          </div>
          <Link href={whatsappUrl} target="_blank" className={styles.buyBtn}>
            <svg 
              className={styles.waIcon} 
              viewBox="0 0 24 24" 
              fill="currentColor"
            >
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.5-5.739-1.451L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.49 1.977 14.03 1.953 11.918 1.953 6.483 1.953 2.06 6.323 2.056 11.752c-.001 1.705.462 3.37 1.34 4.811L2.43 20.806l4.217-1.652zm12.638-7.634c-.269-.135-1.593-.786-1.839-.875-.246-.09-.425-.135-.604.135-.179.27-.692.875-.849 1.054-.157.179-.313.202-.582.067-.269-.135-1.137-.419-2.166-1.337-.801-.714-1.342-1.597-1.499-1.867-.157-.27-.017-.417.118-.552.121-.122.269-.315.403-.473.135-.158.179-.27.27-.45.09-.18.045-.338-.023-.473-.067-.135-.604-1.455-.827-1.996-.217-.523-.456-.452-.604-.452-.157-.008-.336-.008-.515-.008-.179 0-.471.067-.717.337-.246.27-.94.919-.94 2.246s.965 2.61 1.099 2.79c.135.18 1.899 2.9 4.6 4.07.643.278 1.144.444 1.534.568.646.205 1.233.176 1.697.107.518-.077 1.593-.651 1.817-1.28.224-.63.224-1.17.157-1.28-.067-.113-.246-.202-.515-.337z"/>
            </svg>
            <span>Preguntar</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
