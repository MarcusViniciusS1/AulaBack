import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';
import type { RootState } from '../../redux/store';

function ProtectedRoute() {
    // Busca o estado de autenticação do Redux
    const { isAutenticado } = useSelector((state: RootState) => state.auth);

    // Se o usuário estiver autenticado, renderiza a página solicitada (Outlet)
    // Se não, redireciona para a página de login
    return isAutenticado ? <Outlet /> : <Navigate to="/login" replace />;
}

export default ProtectedRoute;