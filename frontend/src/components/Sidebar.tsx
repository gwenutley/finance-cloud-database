//create the navigation sidebar for the application
type Page = 'Dashboard' | 'Budgets' | 'Transactions' | 'Categories';

interface SidebarProps {
    activePage: Page;
    onNavigate: (page: Page) => void;
}

function Sidebar({ activePage, onNavigate }: SidebarProps) {
    const pages: Page[] =[
        'Dashboard',
        'Budgets',
        'Transactions',
        'Categories'
    ];

    return (
        <aside className="Sidebar">
            <h2>My Finance Tracker</h2>
            <nav>
                {pages.map((page) => (
                    <button
                        key={page}
                        className={activePage === page ? 'active' : ''}
                        onClick={() => onNavigate(page)}
                    >
                        {page}
                    </button>
                ))}
            </nav>
        </aside>
    );
}


export default Sidebar;
export type { Page };