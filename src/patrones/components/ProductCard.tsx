import { ReactElement ,createContext } from 'react';
import styles from '../styles/styles.module.css'
import { useProduct } from '../hooks/useProduct'

import { Product, ProductContextProps } from '../interfaces/product.interface';
import { ProductTitle } from './ProductTitle';
import { ProductImg } from './ProductImg';
import { ProductButtons } from './ProductButtons';


interface Props {
    product: Product;
    children?: ReactElement | ReactElement[];
    className?: string;
    style?: React.CSSProperties;
}

export const ProductContext = createContext({} as ProductContextProps);
const { Provider } = ProductContext;

export const ProductCard = ({ product, children, className, style }: Props) => {

    const { counter, inscreaseBy } = useProduct(0);

    return (
        <Provider value={
            {
                counter,
                inscreaseBy,
                product
            }
        }>
            <div className={`${styles.productCard} ${className}`} style={style}>
                {children}
            </div>
        </Provider>
    )
}

ProductCard.Title = ProductTitle
ProductCard.Img = ProductImg
ProductCard.Buttons = ProductButtons
