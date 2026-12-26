export type TCartContextProvider = {
  children: React.ReactNode;
};
export type TCartItems = {
  id:number,
  qty:number
};//cartItem
export type TCartContext = {
  cartItems: TCartItems[],
   handleIncreaseItem: (id: number) => void,
   getProductQty: (id: number) => number,
   handleDecreaseProductQty: (id: number) => void,
   getProductsId: number,
     isLoaded: boolean;
   handleRemoveItem: (id: number) => void // تغییر
};