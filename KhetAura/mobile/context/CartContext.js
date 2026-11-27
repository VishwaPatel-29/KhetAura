
// import React, { createContext, useContext, useState } from "react";
// import { useCart } from "../../context/CartContext";

// const CartContext = createContext();

// export function CartProvider({ children }) {
//   const [cartItems, setCartItems] = useState([]);

//   const addToCart = (product, quantity = 1) => {
//     setCartItems((currentItems) => {
//       const existingItem = currentItems.find(
//         (item) => item.name === product.name
//       );

//       if (existingItem) {
//         return currentItems.map((item) =>
//           item.name === product.name
//             ? { ...item, quantity: item.quantity + quantity }
//             : item
//         );
//       }

//       return [...currentItems, { ...product, quantity }];
//     });
//   };

//   const updateQuantity = (productName, quantity) => {
//     if (quantity <= 0) {
//       removeFromCart(productName);
//       return;
//     }

//     setCartItems((currentItems) =>
//       currentItems.map((item) =>
//         item.name === productName ? { ...item, quantity } : item
//       )
//     );
//   };

//   const removeFromCart = (productName) => {
//     setCartItems((currentItems) =>
//       currentItems.filter((item) => item.name !== productName)
//     );
//   };

//   const clearCart = () => setCartItems([]);

//   const cartCount = cartItems.reduce(
//     (total, item) => total + item.quantity,
//     0
//   );

//   const cartTotal = cartItems.reduce(
//     (total, item) =>
//       total + Number(String(item.price).replace(/[^\d.]/g, "")) * item.quantity,
//     0
//   );

//   return (
//     <CartContext.Provider
//       value={{
//         cartItems,
//         addToCart,
//         updateQuantity,
//         removeFromCart,
//         clearCart,
//         cartCount,
//         cartTotal,
//       }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// }

// export function useCart() {
//   const context = useContext(CartContext);

//   if (!context) {
//     throw new Error("useCart must be used inside CartProvider");
//   }

//   return context;
// }
