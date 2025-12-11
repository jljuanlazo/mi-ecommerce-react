import { useCartContext } from "../../context/CartContext/useCartContext";
import "./Item.css";


//  Cambiamos 'image' por 'imageUrl' en la desestructuración por que no levanta
export const Item = ({ id, name, price, description, imageUrl, stock }) => {

    const { addItem } = useCartContext();

    const handleAddToCart = () => {
        const itemToAdd = {
            id,
            name,
            price,
            image: imageUrl 
        };

        addItem(itemToAdd, 1);
        alert(`¡${name} agregado al carrito!`);
    };

    return (
        <article className="product-item">
          
            <img src={imageUrl} alt={name} />
            <h2 className="product-title">{name}</h2>
            <p>Precio: ${price}</p>
            <p>Descripción: {description}</p>

            <button
                onClick={handleAddToCart}
                disabled={stock === 0}
            >
                Agregar al Carrito
            </button>

        </article>
    );
};