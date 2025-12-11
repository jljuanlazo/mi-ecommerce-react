import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";

import { ItemListContainer } from "./components/ItemListContainer/ItemListContainer";
import { ItemDetailContainer } from "./components/ItemDetailContainer/ItemDetailContainer";
import { Cart } from "./components/Cart/Cart";
import { ProductFormContainer } from "./components/adminComponents/ProductFormContainer/ProductFormContainer";
import { RutaProtegida } from "./components/RutaProtegida/RutaProtegida";
import { Login } from "./components/Login/Login";
import { MainLayout } from "./layouts/MainLayout";
import { AdminLayout } from "./layouts/AdminLayout";

import { CartProvider } from "./context/CartContext/CartProvider";

import { AuthProvider } from "./context/AuthContext/AuthProvider"; 


function App() {
  return (
    <>
      <BrowserRouter>
     
        <AuthProvider> 
          <CartProvider>
            <Routes>

              {/* RUTAS PÚBLICAS */}
              <Route element={<MainLayout />}>
                
                <Route
                  index
                  element={<ItemListContainer titulo={"Bienvenidos"} />}
                />
                <Route
                  path="/category/:category"
                  element={<ItemListContainer titulo={"Productos por Categoría"} />}
                />
                <Route path="/detail/:id" element={<ItemDetailContainer />} />
                <Route path="/carrito" element={<Cart />} />
              </Route>
        
        
              <Route path="/login" element={<Login />} />

             
              <Route element={<RutaProtegida />}>
                <Route path="admin" element={<AdminLayout />}>
                  
                  <Route index element={<ProductFormContainer />} />
                  <Route path="alta-productos" element={<ProductFormContainer />} />
                </Route>
              </Route>

            
              <Route path="*" element={<h1>404 Not Found...</h1>} />
              
            </Routes>
          </CartProvider>
        </AuthProvider>
      </BrowserRouter>
    </>
  );
}

export default App;