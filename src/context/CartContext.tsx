"use client";

import {
  TCartContext,
  TCartContextProvider,
  TCartItems,
} from "@/types/CarconstantsType";
import { createContext, useState,useEffect } from "react";

export const CartContext = createContext({} as TCartContext);

export function CartContextProvider({ children }: TCartContextProvider) {
  const [cartItems, setCartItems] = useState<TCartItems[]>([]);
  const [isLoaded, setIsLoaded] = useState(false); 

 
  useEffect(() => {
    try {
      const saved = localStorage.getItem("cart");
      if (saved) setCartItems(JSON.parse(saved));
    } catch {
      console.error("خواندن سبد ناموفق بود");
    }
    setIsLoaded(true);
  }, []);

 useEffect(() => {
    if (!isLoaded) return;
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems, isLoaded]);
  const handleIncreaseItem = (id: number) => {
    setCartItems((currentItem) => {
      let Product = currentItem.some((item) => item.id === id);
      if (!Product) {
        return [...currentItem, { id, qty: 1 }];
      }
      return currentItem.map((item) =>
        item.id == id ? { ...item, qty: item.qty + 1 } : item,
      );
    });
  }; //دریافت محصول
  const getProductQty = (id: number) => {
    return cartItems.find((item) => item.id === id)?.qty || 0;
  }; //نمایش qty

  const handleDecreaseProductQty = (id: number) => {
    setCartItems((cartItems) => {
      const product = cartItems.find((item) => item.id == id);
      if (!product) {
        return cartItems;
      }
      if (product.qty == 1) {
        return cartItems.filter((item) => item.id !== id);
      }
      return cartItems.map((item) => {
        return item.id == id ? { ...item, qty: item.qty - 1 } : item;
      });
    });
  };//کم کردت تعداد
const getProductsId =cartItems.length
  const handleRemoveItem = (id: number) => {
    setCartItems((currentItem) => currentItem.filter((item) => item.id !== id));
  };
  return (
    <div>
      <CartContext.Provider
        value={{ cartItems, handleIncreaseItem, getProductQty,handleDecreaseProductQty,getProductsId,handleRemoveItem ,isLoaded }}
      >
        {children}
      </CartContext.Provider>
    </div>
  );
}
