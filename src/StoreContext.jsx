import { createContext, useContext, useState, useEffect } from "react";

const StoreContext = createContext();

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("gadget180-cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [wishlist, setWishlist] = useState(() => {
    const savedWishlist = localStorage.getItem("gadget180-wishlist");
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });

  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem("gadget180-orders");
    return savedOrders ? JSON.parse(savedOrders) : [];
  });

  const [toast, setToast] = useState("");

  useEffect(() => {
    localStorage.setItem("gadget180-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("gadget180-wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem("gadget180-orders", JSON.stringify(orders));
  }, [orders]);

  function showToast(message) {
    setToast(message);
    setTimeout(() => setToast(""), 2500);
  }

  function addToCart(product) {
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }

    showToast("Item has been added successfully to the cart");
  }

  function toggleWishlist(product) {
    const saved = wishlist.some((item) => item.id === product.id);

    if (saved) {
      setWishlist(wishlist.filter((item) => item.id !== product.id));
      showToast("Removed from wishlist");
    } else {
      setWishlist([...wishlist, product]);
      showToast("Added to wishlist");
    }
  }

  function updateQuantity(id, change) {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  function removeFromCart(id) {
    setCart(cart.filter((item) => item.id !== id));
  }

  function clearCart() {
    setCart([]);
    showToast("Cart cleared successfully");
  }

  function clearWishlist() {
    setWishlist([]);
    showToast("Wishlist cleared successfully");
  }

  function saveOrder(purchasedItems) {
    const newOrder = {
      id: "G180-" + crypto.randomUUID(),
      date: new Date().toISOString(),
      status: "Paid",

      items: purchasedItems.map((item) => ({
        id: item.id,
        name: item.name,
        image: item.image,
        price: item.price,
        quantity: item.quantity,
      })),

      total: purchasedItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0,
      ),
    };

    setOrders((previousOrders) => [
      newOrder,
      ...previousOrders,
    ]);

    setCart([]);

    return newOrder.id;
  }

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        orders,
        toast,
        addToCart,
        toggleWishlist,
        updateQuantity,
        removeFromCart,
        clearCart,
        clearWishlist,
        saveOrder,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  return useContext(StoreContext);
}