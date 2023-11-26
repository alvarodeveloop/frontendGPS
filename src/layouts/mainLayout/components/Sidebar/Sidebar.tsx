import { Nav, NavDropdown } from 'react-bootstrap';

const Sidebar = () => {
  return (
    <Nav className="col-md-2 d-none d-md-block bg-light sidebar">
      <div className="sidebar-sticky">
        <Nav.Item>
          <Nav.Link href="#">Inicio</Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link href="#">Opción 1</Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link href="#">Opción 2</Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link href="#">Opción 2</Nav.Link>
        </Nav.Item>
        <NavDropdown title="Dropdown" id="basic-nav-dropdown">
          <NavDropdown.Item href="#">Opción 3.1</NavDropdown.Item>
          <NavDropdown.Item href="#">Opción 3.2</NavDropdown.Item>
          <NavDropdown.Divider />
          <NavDropdown.Item href="#">Opción 3.3</NavDropdown.Item>
        </NavDropdown>
        {/* Agrega más opciones según sea necesario */}
      </div>
    </Nav>
  );
};

export default Sidebar;