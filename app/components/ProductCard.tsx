import React from "react";
import AddToCart from "./AddToCart";
// import styles from "./ProductCard.module.css";

const ProductCard = () => {
  return (
    <div className= 'p-4 my-1.5 rounded-4xl bg-amber-100 border-gray-300 hover:bg-amber-300'>
      <AddToCart />
    </div> 
  );
};

export default ProductCard;
