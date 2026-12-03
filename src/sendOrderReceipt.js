import emailjs from "@emailjs/browser";

export async function sendOrderReceipt(order) {
  const formatPrice = (amount) =>
    `₦${amount.toLocaleString("en-NG")}`;

  const orderItems = order.items
    .map(
      (item) =>
        `${item.name} × ${item.quantity} — ${formatPrice(
          item.price * item.quantity
        )}`
    )
    .join("\n");

  const isPickup = order.deliveryMethod === "pickup";

  const deliveryDetails = isPickup
    ? order.pickupLocation
    : [
        order.deliveryAddress?.address,
        order.deliveryAddress?.city,
        order.deliveryAddress?.state,
      ]
        .filter(Boolean)
        .join(", ");

  const templateParams = {
    customer_email: order.customer.email,
    customer_name: order.customer.name,
    order_id: order.id,
    order_date: new Date(order.date).toLocaleDateString("en-GB"),
    payment_reference: order.paymentReference,
    order_items: orderItems,
    subtotal: formatPrice(order.subtotal),
    delivery_fee: formatPrice(order.deliveryFee),
    total: formatPrice(order.total),
    delivery_method: isPickup ? "Store pickup" : "Home delivery",
    delivery_details: deliveryDetails,
  };

  return await emailjs.send(
    import.meta.env.VITE_EMAILJS_SERVICE_ID,
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
    templateParams,
    {
      publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
    }
  );
}