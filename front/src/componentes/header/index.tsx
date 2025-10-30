import { Navbar, Container, Button } from 'react-bootstrap';

interface HeaderProps {
    toggleSidebar: () => void;
}

function Header({ toggleSidebar }: HeaderProps) {
    return (
        <Navbar bg="dark" variant="dark" expand={false} sticky="top" className="shadow-sm">
            <Container fluid>
                <Button variant="outline-light" onClick={toggleSidebar}>
                    <i className="bi bi-list fs-4"></i>
                </Button>
                <Navbar.Brand className="mx-auto fw-bold fs-4">
                    Gerenciamento de Marketing
                </Navbar.Brand>
                {/* Espaçador para manter o título perfeitamente centralizado */}
                <div style={{ width: '48px' }}></div>
            </Container>
        </Navbar>
    );
}

export default Header;