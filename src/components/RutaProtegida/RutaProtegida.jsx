import { Navigate, Outlet } from "react-router-dom"; // Importar Outlet
import { useAuthContext } from "../../context/AuthContext/UseAuthContext";

export const RutaProtegida = () => { // Ya no recibe 'children'
    const { user } = useAuthContext();

    if (!user) {
        // Si no hay usuario, redirige al login
        return <Navigate to="/login" replace />;
    }

    // Si hay usuario, renderiza las rutas anidadas
    return <Outlet />;
};