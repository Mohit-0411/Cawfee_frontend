import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../cart/CartContext";
import { ShoppingCartPlus } from "lucide-react";
import Button from "../UI/Button";

const NavBar = () => {
  const { totalItems, setIsOpen,totalCount} = useCart();
  console.log(totalCount)

  return (
    <header className="sticky top-0 z-50 border-b bg-stone-50 border-gray-200">
      <nav className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="text-xl font-bold text-gray-900 shrink-0">
          CawFee<span className="text-emerald-600">.</span>
        </Link>

        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
          <Link to="/" className="hover:text-emerald-600">Home</Link>
          <Link to="/products" className="hover:text-emerald-600">Menu</Link>

           <Button
          type="button"
          onClick={() => setIsOpen(true)}
          className="rounded-lg px-3.5 py-2 text-sm font-medium flex items-center  text-black "
        >
          <ShoppingCartPlus className="w-5 h-5 text-emerald-600" />{totalCount}
        </Button>
        </div>

        

      </nav>
    </header>
  );
};

export default NavBar;