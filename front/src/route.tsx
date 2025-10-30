import { Route, Routes } from "react-router-dom";
import Home from "./paginas/home";
import LayoutAdmin from "./componentes/LayoutAdmin";
import Login from "./paginas/login";
import Usuario from "./paginas/usuario";
import LayoutLogin from "./componentes/LayoutLogin";
import Cadastrese from "./paginas/cadastrese";
import Empresas from "./paginas/empresas";
import Campanhas from "./paginas/campanhas";
import Clientes from "./paginas/clientes";
import Relatorios from "./paginas/relatorios";
import ProtectedRoute from "./componentes/ProtectedRoute"; // Importe o componente

function AppRoutes() {
    return (
        <Routes>
            {/* Bloco de Rotas Públicas */}
            <Route element={<LayoutLogin />}>
                <Route path="/login" element={<Login />} />
                <Route path="/cadastro" element={<Cadastrese />} />
            </Route>

            {/* Bloco de Rotas Protegidas */}
            <Route element={<ProtectedRoute />}>
                <Route element={<LayoutAdmin />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/empresas" element={<Empresas />} />
                    <Route path="/campanhas" element={<Campanhas />} />
                    <Route path="/clientes" element={<Clientes />} />
                    <Route path="/usuarios" element={<Usuario />} />
                    <Route path="/relatorios" element={<Relatorios />} />
                </Route>
            </Route>
        </Routes>
    );
}

export default AppRoutes;