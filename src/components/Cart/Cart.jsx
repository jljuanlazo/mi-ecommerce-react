import { Link } from 'react-router-dom';
import { useCartContext } from "../../context/CartContext/useCartContext";
import "./Cart.css"; 

export const Cart = () => {
    const { cart, clearCart } = useCartContext();

    const getTotal = () => {
        return cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    };

    if (cart.length === 0) {
        return (
            <div className="cart-empty-message">
                <h2>Tu carrito está vacío. 🛒</h2>
                
                <Link to="/" className="link-home">
                    <button className="back-to-home-btn">
                        Volver al inicio
                    </button>
                </Link>
            </div>
        );
    }

    return (
        <div className="cart-container">
            <h1>Productos en tu Carrito</h1>
            <button onClick={clearCart} className="clear-cart-btn">
                Vaciar Carrito
            </button>
            
            {cart.map((item) => (
                <div key={item.id} className="cart-item">
                    
                    <img 
                        src={item.image} 
                        alt={item.name} 
                        className="cart-item-image" 
                    />
                    
                    <div className="cart-item-info">
                        <h3>{item.name}</h3>
                        <p className="item-quantity">
                            Cantidad: {item.quantity}
                        </p>
                        <p>
                            Precio Unitario: ${item.price.toFixed(2)}
                        </p>
                        <p className="item-subtotal">
                            Subtotal: ${ (item.price * item.quantity).toFixed(2) }
                        </p>
                    </div>
                </div>
            ))}
            
            <h2 className="cart-total">
                Total de la compra: ${getTotal().toFixed(2)}
            </h2>
            
            <button className="checkout-btn">
                Finalizar Compra                                
            </button>
        </div>
    );
};