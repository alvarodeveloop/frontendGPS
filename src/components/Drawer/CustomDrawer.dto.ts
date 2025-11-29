export interface IDrawerCompanies{
    isOpen : boolean;
    toggleDrawer: () => void;
    children : React.ReactNode
    title: string;
}

export interface IDrawerCustomProperties {
    orientation: "top" | "left" | "right" | "bottom";
    class: string;
    lockScroll: boolean;
}