import { useContext } from 'react';
import styles from '../styles/styles.module.css'
import noImage from '../assets/no-image.jpg'
import { ProductContext } from './ProductCard';

export const ProductImg = ({className}: {className?: string  }) => {

    const { product } = useContext(ProductContext);
    return (
        <img src={product.img || noImage} alt="Product" className={`{styles.productImage} ${className || ''}`} style={{ width: '100%', borderRadius: '15px' }} />)
}