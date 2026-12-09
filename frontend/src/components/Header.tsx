//create the header for each page of the application
type HeaderName = 'Dashboard' | 'Budgets' | 'Transactions' | 'Categories';

interface HeaderProps {
    activePage: HeaderName;
}

function Header({ activePage }: HeaderProps) {
    return (
        <header className="Header">
            <h1>My Finance Tracker</h1>
            <h2>{activePage}</h2>
            <p>Welcome! Here's an overview of your finances.</p>
        </header>
    )
}

export default Header;