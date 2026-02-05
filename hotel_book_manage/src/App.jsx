import { useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Link } from 'react-router-dom';
import './App.css'

import Nav from './components/Nav';
import { Outlet } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

function App() {
  useEffect(() => {
    try {
      localStorage.removeItem('simulateMobile');
    } catch (e) {
      // ignore
    }
  }, []);
  return (
    <AuthProvider>
      <div>
        <Nav />   
        <div className="p-6">
          <Outlet />
        </div>
      </div>
    </AuthProvider>
  );
}

export default App;
