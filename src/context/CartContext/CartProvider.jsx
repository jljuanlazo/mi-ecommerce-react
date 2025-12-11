import { useState } from "react";
import { CartContext } from "./CartContext";

export const CartProvider = ({ children }) => {
    
    const [cart, setCart] = useState([]);

    const isInCart = (id) => {
        return cart.some(item => item.id === id);
    };

    const addItem = (item, quantity) => {
        
        if (isInCart(item.id)) {
            const updatedCart = cart.map((prod) => {
                if (prod.id === item.id) {
                    return { ...prod, quantity: prod.quantity + quantity };
                }
                return prod;
            });
            setCart(updatedCart);
            alert(`Se agregó ${quantity} de ${item.name} (Total en carrito: ${updatedCart.find(p => p.id === item.id).quantity})`);

        } else {
            const newItem = { ...item, quantity };
            setCart([...cart, newItem]);
            alert(`${item.name} agregado x${quantity}`);
        }
    };

    const clearCart = () => {
        setCart([]);
    }
    
    const getTotalItems = () => {
        return cart.reduce((acc, item) => acc + item.quantity, 0);
    };

    const values = {
        cart,
        addItem, 
        clearCart, 
        getTotalItems,
    };

    return <CartContext.Provider value={values}>{children} </CartContext.Provider>
}