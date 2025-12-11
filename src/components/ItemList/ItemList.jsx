import{Link} from "react-router-dom";
import{Item} from "../Item/Item";


export const ItemList =({list})=>{
    return(<>
    {list.length ?(
    list.map((prod)=>(
        <Link to={`/detail/${prod.id}` }key={prod.id}>
    
    {/*""...produc" recibe el componente clave-valor desestructurado*/}   
    <Item {...prod}/>
    
    </Link>
    ))
    ):(
    <p>No hay productos</p> )}
    </>
    );
}