import { PropsWithChildren, useContext } from 'react';

import { ProductContext } from './ProductCard';

export const ProductTitle = ({className}: {className?: string}) => {
    const { product } = useContext(ProductContext);
    return (
        <span className={`{styles.productDescription} ${className || ''}`}>
            {product.title}
        </span>
    )
}