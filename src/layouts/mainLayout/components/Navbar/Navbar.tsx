import { Navbar , Container, Nav, NavDropdown} from 'react-bootstrap'
import './css/Navbar.scss';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { INavbar } from './types/Navbar.dto';

const NavbarComponent: React.FC<INavbar> = ({resources}) => {
    
    console.log(resources);
    
    const configStyleComponent = useMemo(() => {
        return <span className='profileItem'><i className='fas fa-user'></i>Configuracion</span> 
    },[])
    

    return (    
        <Navbar expand="lg" className="bg-body-tertiary" bg="dark" data-bs-theme="dark">
        <Container>
            <Navbar.Brand as={Link} to={'/internal'}>Contabilidad</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
                <Nav.Link as={Link} to={'/internal/config'} >Configuracion</Nav.Link>
                <Nav.Link href="#link">Link</Nav.Link>
                <NavDropdown title="Dropdown" id="basic-nav-dropdown">
                <NavDropdown.Item href="#action/3.1">Action</NavDropdown.Item>
                <NavDropdown.Item href="#action/3.2">
                    Another action
                </NavDropdown.Item>
                <NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item href="#action/3.4">
                    Separated link
                </NavDropdown.Item>
                </NavDropdown>
            </Nav>
            <Nav>
                <NavDropdown title={configStyleComponent} id="basic-nav-dropdown">
                <NavDropdown.Item href="#action/3.1">Salir</NavDropdown.Item>
                </NavDropdown>
            </Nav>
            </Navbar.Collapse>
        </Container>
        </Navbar>
    )
}

export default NavbarComponent