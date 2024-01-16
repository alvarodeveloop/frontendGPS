import { useMemo } from 'react'
import { INavbarResources } from '../../types/Navbar.dto'
import { MAIN_LINKS } from '@main/routes/navLinks/navLinks'
import { Link, type To } from 'react-router-dom';
import { Nav, NavDropdown } from 'react-bootstrap';

const MainLinksNavbar = (resources: INavbarResources[]) => {

    const links = useMemo(() => {
        return MAIN_LINKS.filter(link =>  resources.find(resource => link.codigo === resource.codigo))
    },[resources]);

    return links.map((link, iterator: number) => {
        if(link.children){
            return (
                <NavDropdown key={link.nombre+'-resource'} title={link.nombre} id={`${link.nombre}-navbarDropdown`}>
                    {link.children.map(childrenLink => (
                        <NavDropdown.Item key={`${childrenLink.nombre}-childrenLink`} as={Link} to={childrenLink.path as To}>
                            {childrenLink.nombre}
                        </NavDropdown.Item>
                    ))}
                    {(links.length - 1) > iterator && <NavDropdown.Divider />}
                </NavDropdown>
            )
        }else{
            return <Nav.Link key={link.nombre+'-resource'} as={Link} to={link.path as To} >{link.nombre}</Nav.Link> 
        }
    })
}

export default MainLinksNavbar