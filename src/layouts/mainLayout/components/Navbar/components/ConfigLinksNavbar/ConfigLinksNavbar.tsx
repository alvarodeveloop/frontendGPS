import React, { useMemo } from 'react'
import { INavbarResources } from '../../types/Navbar.dto'
import { CONFIG_LINKS } from '@main/routes/navLinks/navLinks'
import { Link, type To } from 'react-router-dom';
import { NavDropdown } from 'react-bootstrap';

const ConfigLinksNavbar = (resources: INavbarResources[]) => {

    const links = useMemo(() => {
        return CONFIG_LINKS.filter(link =>  resources.find(resource => link.codigo === resource.codigo))
    },[resources]);

    return links.map((link) => {
        return (
            <React.Fragment key={link.nombre+'-resource'}>
                <NavDropdown.Item as={Link} to={link.path as To} >{link.nombre}</NavDropdown.Item> 
                <NavDropdown.Divider />
            </React.Fragment>
        )
    })
}

export default ConfigLinksNavbar