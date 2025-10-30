import { useState } from "react";
import { Outlet } from "react-router-dom";
import Footer from "../footer";
import Header from "../header";
import Sidebar from "../sidebar";

function LayoutAdmin() {
    // Estado para controlar a visibilidade do menu
    const [showSidebar, setShowSidebar] = useState(false);

    // Função para abrir/fechar o menu
    const handleToggleSidebar = () => setShowSidebar(!showSidebar);
    const handleCloseSidebar = () => setShowSidebar(false);

    return (
        <div className="d-flex flex-column w-100">
            {/* O Header recebe a função para abrir o menu */}
            <Header toggleSidebar={handleToggleSidebar} />

            {/* O Sidebar (Offcanvas) é controlado pelo estado 'showSidebar' */}
            <Sidebar show={showSidebar} handleClose={handleCloseSidebar} />

            <main className="flex-grow-1 p-4">
                <Outlet />
            </main>

            <Footer />
        </div>
    );
}

export default LayoutAdmin;