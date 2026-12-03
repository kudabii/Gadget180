import { jsPDF } from "jspdf";

export function downloadReceipt(order) {
  const doc = new jsPDF();

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  const isDelivery = order.deliveryMethod === "delivery";

  const formattedDate = new Date(order.date).toLocaleDateString(
    "en-GB",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  const subtotal =
    order.subtotal ??
    order.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

  const deliveryFee = order.deliveryFee ?? 0;

  let y = 20;

  // WRITE TEXT TO THE PDF

  function writeLine(text, size = 11, bold = false) {
    doc.setFont("helvetica", bold ? "bold" : "normal");
    doc.setFontSize(size);

    const lines = doc.splitTextToSize(
      String(text),
      pageWidth - 40
    );

    lines.forEach((line) => {
      if (y > pageHeight - 20) {
        doc.addPage();
        y = 20;
      }

      doc.text(line, 20, y);

      y += size * 0.45 + 2;
    });
  }

  // ADD DIVIDER

  function divider() {
    if (y > pageHeight - 30) {
      doc.addPage();
      y = 20;
    }

    doc.setDrawColor(220, 220, 220);

    doc.line(20, y, pageWidth - 20, y);

    y += 10;
  }

  // FORMAT PRICE

  function formatPrice(amount) {
    return `NGN ${amount.toLocaleString("en-NG")}`;
  }

  // RECEIPT HEADER

  doc.setTextColor(194, 65, 12);

  writeLine("Gadget180°", 24, true);

  doc.setTextColor(36, 36, 36);

  writeLine("Order Receipt", 18, true);

  writeLine("TEST MODE - No real payment", 10);

  y += 5;

  // ORDER INFORMATION

  writeLine(`Order number: ${order.id}`);

  writeLine(`Order date: ${formattedDate}`);

  writeLine(
    `Payment reference: ${order.paymentReference || "Not available"}`
  );

  writeLine(`Payment status: ${order.status} (Test Mode)`);

  y += 5;

  divider();

  // CUSTOMER INFORMATION

  writeLine("Customer information", 14, true);

  writeLine(`Name: ${order.customer?.name || "Not available"}`);

  writeLine(`Email: ${order.customer?.email || "Not available"}`);

  writeLine(`Phone: ${order.customer?.phone || "Not available"}`);

  y += 5;

  divider();

  // PURCHASED PRODUCTS

  writeLine("Purchased products", 14, true);

  order.items.forEach((item, index) => {
    writeLine(`${index + 1}. ${item.name}`, 12, true);

    writeLine(`Quantity: ${item.quantity}`);

    writeLine(`Unit price: ${formatPrice(item.price)}`);

    writeLine(
      `Amount: ${formatPrice(item.price * item.quantity)}`
    );

    y += 4;
  });

  divider();

  // PRICE BREAKDOWN

  writeLine(`Subtotal: ${formatPrice(subtotal)}`);

  writeLine(
    `Delivery fee: ${
      deliveryFee === 0
        ? "Free"
        : formatPrice(deliveryFee)
    }`
  );

  doc.setTextColor(194, 65, 12);

  writeLine(
    `Total paid: ${formatPrice(order.total)}`,
    16,
    true
  );

  doc.setTextColor(36, 36, 36);

  y += 5;

  divider();

  // FULFILMENT INFORMATION

  writeLine("Fulfilment information", 14, true);

  if (isDelivery && order.deliveryAddress) {
    const address = order.deliveryAddress;

    writeLine("Method: Home delivery");

    writeLine(`State: ${address.state}`);

    writeLine(`City / Area: ${address.city}`);

    writeLine(`Address: ${address.address}`);

    if (address.landmark) {
      writeLine(`Landmark: ${address.landmark}`);
    }

    if (address.instructions) {
      writeLine(`Instructions: ${address.instructions}`);
    }
  } else if (order.deliveryMethod === "pickup") {
    writeLine("Method: Store pickup");

    writeLine("Store: Gadget180° Pickup Store");

    writeLine(
      `Location: ${order.pickupLocation || "Not available"}`
    );

    writeLine("Pickup fee: Free");
  } else {
    writeLine("Fulfilment information not available.");
  }

  y += 5;

  divider();

  // RECEIPT FOOTER

  writeLine(
    "Thank you for shopping with Gadget180°!",
    12,
    true
  );

  writeLine(
    "This receipt was generated for a demonstration transaction.",
    10
  );

  // DOWNLOAD PDF

  doc.save(`Gadget180-Receipt-${order.id}.pdf`);
}