import React, { useContext } from 'react'
import { ProductCard } from '../components/ProductCard'
import { ProductImg } from '../components/ProductImg'
import { Product } from '../interfaces/product.interface';
import { ProductButtons } from '../components/ProductButtons';

import '../styles/custom.css';

export const ShoppingPage = () => {

    const producto: Product = {
        id: '1',
        title: 'Coffee Mug - 350ml',
        img: './coffee-mug.png'
    }

    const product2: Product = {
        id: '2',
        title: 'Coffee Mug - 500ml',
    }

    return (
        <div >
            <h1 >Shopping Page</h1>
            <hr />
            <div style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap' }}>

                <ProductCard product={producto}   >
                    <ProductImg ></ProductImg>
                    <ProductButtons></ProductButtons>
                </ProductCard>

                <ProductCard product={product2} className='bg-dark'>
                    <ProductImg className='custom-image'></ProductImg>
                    <ProductCard.Title className='text-white' ></ProductCard.Title>
                </ProductCard>

                    <ProductCard product={producto} style={{ backgroundColor: 'blue' }}   >
                    <ProductImg ></ProductImg>
                    <ProductButtons></ProductButtons>
                </ProductCard>
            </div>
        </div>
    )
}
