import Image from 'next/image';
import styles from './portfolio-identity.module.css';

export default function PortfolioIdentity() {
  return (
    <div className={styles.identity}>
      {/* The owner-supplied studio portrait has a fixed face crop at both placements.
          The adjacent name supplies the equivalent text for this image. */}
      <span className={styles.portrait}>
        <Image
          src="/photos/commerce-professional-portrait.jpg"
          alt=""
          width={966}
          height={1450}
          sizes="120px"
        />
      </span>
      <div>
        <strong className={styles.name}>Jomar Vallite</strong>
        <span className={styles.availability}>Philippines-based, working Australian hours</span>
      </div>
    </div>
  );
}
