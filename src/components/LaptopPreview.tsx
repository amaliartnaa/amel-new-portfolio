import Image from 'next/image';

import styles from '@/components/LaptopPreview.module.css';

type LaptopPreviewProps = {
  src: string;
  alt: string;
  fit?: 'cover' | 'contain';
};

export default function LaptopPreview({
  src,
  alt,
  fit = 'cover',
}: LaptopPreviewProps) {
  return (
    <div className={styles.laptop}>
      <div className={styles.lid}>
        <span className={styles.camera} aria-hidden='true' />
        <div className={styles.screen}>
          <Image
            src={src}
            alt={alt}
            fill
            sizes='(min-width: 1024px) 42vw, 85vw'
            className={
              fit === 'contain' ? 'object-contain' : 'object-cover object-top'
            }
          />
        </div>
        <div className={styles.hinge} aria-hidden='true' />
      </div>
      <div className={styles.base} aria-hidden='true'>
        <div className={styles.indent} />
      </div>
    </div>
  );
}
