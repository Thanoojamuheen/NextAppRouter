"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
}

interface CartContextType {
  cart: Product[];

  addToCart: (product: Product) => void;

  removeFromCart: (id: number) => void;
}

const CartContext = createContext<CartContextType>({
  cart: [],
  addToCart: () => {},
  removeFromCart: () => {},
});

export const useCart = () => useContext(CartContext);

export const CartProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [cart, setCart] = useState<Product[]>([]);

  // ADD PRODUCT

  const addToCart = (product: Product) => {
    setCart([...cart, product]);

    alert("Product Added To Cart");
  };

  // REMOVE PRODUCT

  const removeFromCart = (id: number) => {
    const updatedCart = cart.filter(
      (item) => item.id !== id
    );

    setCart(updatedCart);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};