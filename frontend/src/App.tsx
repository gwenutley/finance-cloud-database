import { useState } from 'react';
import Sidebar, { type Page } from './components/Sidebar';
import Header from './components/Header';
import './App.css';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Budgets from './pages/Budget';
import Categories from './pages/Categories'

function App() {
  const [activePage, setActivePage] = useState<Page>('Dashboard');
  return (
    <div className="App">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
      />
      <main className="MainContent">
        <Header activePage={activePage} />

        <section className="Content">
          {activePage === 'Dashboard' && <Dashboard />}
          {activePage === 'Transactions' && <Transactions />}
          {activePage === 'Budgets' && <Budgets />}
          {activePage === 'Categories' && <Categories />}
        </section>
      </main>
    </div>
  )
}

export default App;