import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Link } from 'react-router-dom';
import './App.css'

import Nav from './components/Nav';
import { Outlet } from 'react-router-dom';

function App() {
  return (
    <div>
      <Nav />   
      <div className="p-6">
        <Outlet />
      </div>
    </div>
  );
}

export default App;
