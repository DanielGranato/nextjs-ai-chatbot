import Image from 'next/image';
import icon from './search.png';
import styles from './searchInput.module.css';

export default function SearchInput() {
  return (
    <div className={styles.inputGroup}>
      <input type="text" className={styles.formControl} placeholder="Pesquisar" aria-label="Pesquisar" />
      <div className={styles.inputGroupAppend}>
        <span className={styles.inputGroupText}>
          <Image src={icon} alt="Pesquisar" />
        </span>
      </div>
    </div>
  );
}
