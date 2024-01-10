export interface ICustomTabs{
    fill: boolean
    className?: string
    id: string
    defaultActiveKey: string;
    children: React.ReactNode;
    activeKey: string;
    onSelect: (key: string | null) => void
}