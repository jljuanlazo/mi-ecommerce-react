import { useCartContext } from "../../context/CartContext/useCartContext";

export const ItemDetail = ({ detail }) => {
    const { addItem } = useCartContext();
    
    const quantityToAdd = 1; 

    const handleAddToCart = () => {
        addItem(detail, quantityToAdd);
    };

    return (
        <div className="item-detail-view">
            
            <img 
                src={detail.image} 
                alt={detail.name} 
                style={{ maxWidth: '500px', borderRadius: '8px' }}
            />
            
            <div className="item-detail-info">
                <h1>{detail.name}</h1>
                <p><strong>Precio:</strong> ${detail.price}</p>
                <p><strong>Descripción:</strong> {detail.description}</p>
                <p><strong>Stock disponible:</strong> {detail.stock}</p>
                
                <button 
                    onClick={handleAddToCart}
                    disabled={detail.stock === 0}
                    className="add-to-cart-btn"
                >
                    Enviar {quantityToAdd} unidad al Carrito
                </button>
            </div>
            
        </div>
    );
};