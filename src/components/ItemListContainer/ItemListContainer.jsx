import { useEffect, useState } from "react";
import { ItemList            } from '../ItemList/ItemList';
import { useParams           } from "react-router-dom";
import { getProducts         } from "../../services/products"; 

import "./ItemListContainer.css"

export const ItemListContainer = ({titulo}) => {
    const [products, setProducts] = useState([]);
    const { category } = useParams();

    useEffect(() => {
        getProducts(category)
            .then((data) => setProducts(data))
            .catch((err)=> console.log(err));
    }, [category]);    
        let url = "/products.json"; 

 /*       fetch(url)
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Fallo al buscar datos");
                }
                return res.json();
            })
            .then((data) => {
                if (category) {
                    const filtered = data.filter((product) => product.category.toLowerCase() === category.toLowerCase());
                    setProducts(filtered);
                } else {
                    setProducts(data);
                }
            })
            .catch((err) => {
                console.error(err);
            });
 */

  

    return ( 
        <section>
            <h1>{category ? `Categoría: ${category}` : "Bienvenido"}</h1>
            <ItemList list={products} /> 
        </section>
    );
};