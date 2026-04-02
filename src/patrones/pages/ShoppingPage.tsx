import React from 'react'
import { ProductCard } from '../components/ProductCard'

export const ShoppingPage = () => {
    return (
        <div>
            <h1>Shopping Page</h1>
            <hr />
            <div style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap' }}>
                <ProductCard product={{ id: '1', title: 'Coffee Mug', img: './coffee-mug.png' }} />
                <ProductCard product={{ id: '2', title: 'T-Shirt'}} />
            </div>
        </div>
    )
}
