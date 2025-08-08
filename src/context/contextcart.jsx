import { createContext, useContext, useState, useEffect } from "react";
import toast from "react-hot-toast";
import templatesData from "../data/template"; 

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [templates] = useState(templatesData);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    localStorage.removeItem("credits");
    localStorage.removeItem("purchased");
  }, []); 

  const [credits, setCredits] = useState(500);
  const [purchased, setPurchased] = useState([]);

  useEffect(() => {
    localStorage.setItem("purchased", JSON.stringify(purchased));
  }, [purchased]);

  useEffect(() => {
    localStorage.setItem("credits", credits);
  }, [credits]);

  const addToCart = (template) => {
    if (cart.find((item) => item.id === template.id)) {
      toast.error("Already in cart");
      return;
    }
    if (purchased.includes(template.id)) {
      toast.error("Already purchased");
      return;
    }
    setCart([...cart, template]);
    toast.success("Added to cart");
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
    toast("Removed from cart");
  };

  const checkout = () => {
    const totalCost = cart.reduce((sum, t) => sum + t.cost, 0);
    if (totalCost > credits) {
      toast.error("Insufficient credits");
      return;
    }
    setCredits(credits - totalCost);
    setPurchased([...purchased, ...cart.map((c) => c.id)]);
    setCart([]);
    toast.success(`Purchase successful! Remaining credits: ${credits - totalCost}`);
  };

  return (
    <CartContext.Provider
      value={{
        templates,
        cart,
        credits,
        purchased,
        addToCart,
        removeFromCart,
        checkout,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
