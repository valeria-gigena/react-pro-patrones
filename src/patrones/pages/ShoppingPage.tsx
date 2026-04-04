import React, { useContext } from "react";
import { ProductCard } from "../components/ProductCard";
import { ProductImg } from "../components/ProductImg";
import { Product } from "../interfaces/product.interface";
import { ProductButtons } from "../components/ProductButtons";
import { ProductTitle } from "../components/ProductTitle";

import "../styles/custom.css";

export const ShoppingPage = () => {
  const products: Product[] = [
    {
      id: "1",
      title: "Coffee Mug - 350ml",
      img: "./coffee-mug.png",
    },
    {
      id: "2",
      title: "Coffee Mug - 500ml",
      img: './coffee-mug2.png'
    },
  ];

  return (
    <div>
      <h1>Shopping Page</h1>
      <hr />
      <div style={{ display: "flex", flexDirection: "row", flexWrap: "wrap" }}>

        <div className="shopping-cart">
             <ProductCard key={products[0].id} product={products[0]} className="bg-dark text-white">
            <ProductImg></ProductImg>
            <ProductTitle style={{ fontWeight: 'bld' }}></ProductTitle>
            <ProductButtons  style={{
                        display: 'flex',
                        justifyContent: 'end',
                        color : 'white'
                    }}></ProductButtons>
          </ProductCard>
        </div>
        {products.map((producto) => (
          <ProductCard key={producto.id} product={producto} className="bg-dark text-white">
            <ProductImg></ProductImg>
            <ProductTitle style={{ fontWeight: 'bld' }}></ProductTitle>
            <ProductButtons  style={{
                        display: 'flex',
                        justifyContent: 'end',
                        color : 'white'
                    }}></ProductButtons>
          </ProductCard>
        ))}
      </div>
    </div>
  );
};
