import { Link } from "react-router-dom";
import logo from '../../img/logo.png';
import { Nav, Offcanvas } from 'react-bootstrap';

interface SidebarProps {
    show: boolean;
    handleClose: () => void;
}

function Sidebar({ show, handleClose }: SidebarProps) {
    
    // Cor de fundo mais escura para o sidebar
    const sidebarBgColor = "#0d1117";

    return (
        <Offcanvas show={show} onHide={handleClose} placement="start" style={{ backgroundColor: sidebarBgColor, color: 'white', width: '280px' }}>
            <Offcanvas.Header closeButton>
                <Offcanvas.Title>
                    <div className="d-flex flex-column align-items-center">
                        <img src={logo} alt="logo" className="rounded-circle mb-2" width="100" height="100" />
                        <span className="fs-4">Marketing Pro</span>
                    </div>
                </Offcanvas.Title>
            </Offcanvas.Header>
            <Offcanvas.Body>
                <hr className="mt-0" />
                <Nav variant="pills" className="flex-column mb-auto" onClick={handleClose}>
                    <Nav.Item>
                        <Nav.Link as={Link} to="/" className="text-white fs-5 mb-1"><i className="bi bi-speedometer2 me-3"></i>Dashboard</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                        <Nav.Link as={Link} to="/empresas" className="text-white fs-5 mb-1"><i className="bi bi-building me-3"></i>Empresas</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                        <Nav.Link as={Link} to="/campanhas" className="text-white fs-5 mb-1"><i className="bi bi-megaphone me-3"></i>Campanhas</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                        <Nav.Link as={Link} to="/clientes" className="text-white fs-5 mb-1"><i className="bi bi-people me-3"></i>Clientes</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                        <Nav.Link as={Link} to="/usuarios" className="text-white fs-5 mb-1"><i className="bi bi-person-gear me-3"></i>Usuários</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                        <Nav.Link as={Link} to="/relatorios" className="text-white fs-5 mb-1"><i className="bi bi-file-earmark-bar-graph me-3"></i>Relatórios</Nav.Link>
                    </Nav.Item>
                </Nav>
            </Offcanvas.Body>
        </Offcanvas>
    );
}

export default Sidebar;