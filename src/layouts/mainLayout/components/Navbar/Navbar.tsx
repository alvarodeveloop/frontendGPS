import { Navbar , Container, Nav, NavDropdown} from 'react-bootstrap'
import './css/Navbar.scss';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { INavbar} from './types/Navbar.dto';
import MainLinksNavbar from './components/MainLinksNavbar/MainLinksNavbar';
import ConfigLinksNavbar from './components/ConfigLinksNavbar/ConfigLinksNavbar';
import closeUserSession from '@main/utils/closeUserSession';

const NavbarComponent: React.FC<INavbar> = ({resources}) => {
    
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
                {MainLinksNavbar(resources)}
            </Nav>
            <Nav>
                <NavDropdown title={configStyleComponent} id="basic-nav-dropdown-config">
                    {ConfigLinksNavbar(resources)}
                    <NavDropdown.Item onClick={closeUserSession}>Cerrar sesion<i className='fas fa-key closeSessionIcon'></i></NavDropdown.Item> 
                </NavDropdown>
            </Nav>
            </Navbar.Collapse>
        </Container>
        </Navbar>
    )
}

export default NavbarComponent