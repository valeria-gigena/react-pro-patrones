import { useContext } from 'react';
import noImage from '../assets/no-image.jpg'
import styles from '../styles/styles.module.css'
import { ProductContext } from './ProductCard';

export const ProductImg = () => {

       const { product } = useContext(ProductContext);
    
    return (
        <img src={product.img || noImage} alt="Product" className={styles.productImage} style={{ width: '100%', borderRadius: '15px' }} />)
}