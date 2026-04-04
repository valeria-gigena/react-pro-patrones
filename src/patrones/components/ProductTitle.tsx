import {  useContext } from 'react';

import { ProductContext } from './ProductCard';

interface Props {
    className?: string;
    style: React.CSSProperties;
}
export const ProductTitle = ({className, style}: {className?: string; style: React.CSSProperties}) => {
    const { product } = useContext(ProductContext);
    return (
        <span className={`{styles.productDescription} ${className || ''}`} style={style}>
            {product.title}
        </span>
    )
}