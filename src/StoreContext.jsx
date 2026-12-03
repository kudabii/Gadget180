import { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";

const StoreContext = createContext();

export function StoreProvider({ children }) {
  const { user, isAuthenticated } = useAuth();

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("gadget180-cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [wishlist, setWishlist] = useState(() => {
    const savedWishlist = localStorage.getItem("gadget180-wishlist");
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });

  const [allOrders, setAllOrders] = useState(() => {
    const savedOrders = localStorage.getItem("gadget180-orders");
    return savedOrders ? JSON.parse(savedOrders) : [];
  });

  const [toast, setToast] = useState("");

  // GET ORDERS BELONGING TO THE CURRENT USER

  const orders = isAuthenticated
    ? allOrders.filter((order) => order.userId === user.id)
    : [];

  useEffect(() => {
    localStorage.setItem("gadget180-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("gadget180-wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem("gadget180-orders", JSON.stringify(allOrders));
  }, [allOrders]);

  function showToast(message) {
    setToast(message);
    setTimeout(() => setToast(""), 2500);
  }

  // ADD PRODUCT TO CART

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

  // ADD ALL WISHLIST PRODUCTS TO CART

  function addAllWishlistToCart() {
    if (wishlist.length === 0) return;

    const newItems = wishlist.filter(
      (product) =>
        !cart.some((item) => item.id === product.id),
    );

    if (newItems.length === 0) {
      showToast("All wishlist items are already in your cart");
      return;
    }

    setCart((previousCart) => {
      const itemsToAdd = wishlist.filter(
        (product) =>
          !previousCart.some((item) => item.id === product.id),
      );

      return [
        ...previousCart,
        ...itemsToAdd.map((product) => ({
          ...product,
          quantity: 1,
        })),
      ];
    });

    showToast("Wishlist items added successfully to the cart");
  }

  // TOGGLE WISHLIST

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

  // UPDATE CART QUANTITY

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

  // REMOVE PRODUCT FROM CART

  function removeFromCart(id) {
    setCart(cart.filter((item) => item.id !== id));
  }

  // CLEAR CART

  function clearCart() {
    setCart([]);
    showToast("Cart cleared successfully");
  }

  // CLEAR WISHLIST

  function clearWishlist() {
    setWishlist([]);
    showToast("Wishlist cleared successfully");
  }

  // SAVE COMPLETED ORDER

  function saveOrder(purchasedItems, orderDetails = {}) {
    const subtotal = purchasedItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );

    const deliveryFee = orderDetails.deliveryFee ?? 0;

    const newOrder = {
      id: "G180-" + crypto.randomUUID(),

      userId: user?.id || null,

      date: new Date().toISOString(),

      status: "Paid",

      paymentReference: orderDetails.paymentReference || "",

      customer: orderDetails.customer || null,

      deliveryMethod: orderDetails.deliveryMethod || null,

      deliveryAddress: orderDetails.deliveryAddress || null,

      pickupLocation: orderDetails.pickupLocation || null,

      items: purchasedItems.map((item) => ({
        id: item.id,
        name: item.name,
        image: item.image,
        price: item.price,
        quantity: item.quantity,
      })),

      subtotal,

      deliveryFee,

      total: subtotal + deliveryFee,
    };

    setAllOrders((previousOrders) => [
      newOrder,
      ...previousOrders,
    ]);

    setCart([]);

    return newOrder;
  }

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        orders,
        toast,
        addToCart,
        addAllWishlistToCart,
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