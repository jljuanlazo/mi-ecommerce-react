import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ItemDetail } from '../ItemDetail/ItemDetail';
import { getProductById } from '../../services/products';

export const ItemDetailContainer = () => {

    const [detail, setDetail] = useState(null); 
    const [loading, setLoading] = useState(true); 
    const { id } = useParams();

    useEffect(() => {
        setLoading(true);
        getProductById(id)
            .then((data) => setDetail(data))
            .catch((err) => console.log(err))
           
    }, [id]);


/*        setLoading(true); 
          fetch("/products.json")
            .then((res) => {
                if (!res.ok) {
                    throw new Error("No se encontró la fuente de datos");
                }
                return res.json();
            })
            .then((data) => {
                const idNumber = parseInt(id);
              
                const found = data.find(prod => prod.id === idNumber);


                setDetail(found || null); 
            })
            .catch((err) => {

                console.error("Error al cargar datos:", err);
                setDetail(null);
            })
            .finally(() => {
                setLoading(false); 

           });
*/

    return (
        <main>
            {loading ? (
                // Muestra "Cargando..." mientras se obtienen los datos.
                <p>Cargando...</p>
            ) : detail ? (
                // Si la carga terminó y hay detalle, lo muestra.
                <ItemDetail detail={detail} />
            ) : (
                // Si la carga terminó y no hay detalle (es null), muestra el error.
                <p>Lo sentimos, el producto no fue encontrado.</p>
            )}
        </main>
    );
};