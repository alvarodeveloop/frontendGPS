import { useMemo } from 'react'
import { INavbarResources } from '../../types/Navbar.dto'
import { CONFIG_LINKS } from '@main/routes/navLinks/navLinks'
import { Link } from 'react-router-dom';
import { NavDropdown } from 'react-bootstrap';

const ConfigLinksNavbar = (resources: INavbarResources[]) => {

    const links = useMemo(() => {
        return CONFIG_LINKS.filter(link =>  resources.find(resource => link.codigo === resource.codigo))
    },[resources]);

    return links.map((link) => {
        return (
            <>
                <NavDropdown.Item key={link.nombre+'-resource'} as={Link} to={link.path} >{link.nombre}</NavDropdown.Item> 
                <NavDropdown.Divider />
            </>
        )
    })
}

export default ConfigLinksNavbar