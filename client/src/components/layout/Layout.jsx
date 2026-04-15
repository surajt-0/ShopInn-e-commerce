import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import CartDrawer from '../cart/CartDrawer';
import { useState } from 'react';

export const CartContext = React.createContext();

export default function Layout() {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <CartContext.Provider value={{ cartOpen, setCartOpen }}>
      <div className="min-h-screen flex flex-col">
        <Navbar onCartClick={() => setCartOpen(true)} />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
        <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      </div>
    </CartContext.Provider>
  );
}
