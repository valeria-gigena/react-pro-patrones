import styles from '../styles/styles.module.css'
import { useProduct } from '../hooks/useProduct'
import noImage from '../assets/no-image.jpg'
import { Product } from '../interfaces/product.interface';

interface Props {
    product: Product;
}

export const ProductCard = ({ product }: Props) => {

    const { counter, inscreaseBy } = useProduct(0);


    return (
        <div className={styles.productCard}>
            {/* <img src={noImage} alt="No Image" className={styles.productImage} style={{width:'95%'}}/> */}
            {<img src={product.img || noImage} alt={product.title} className={styles.productImage} style={{ width: '100%', borderRadius: '15px' }} />}
            <span className={styles.productDescription}>{product.title}</span>
            <div className={styles.buttonsContainer}>
                <button className={styles.buttonMinus} onClick={() => inscreaseBy(-1)}>
                    -
                </button>
                <div className={styles.countLabel}>{counter}</div>
                <button className={styles.buttonAdd} onClick={() => inscreaseBy(1)}>
                    +
                </button>
            </div>
        </div>
    )
}
