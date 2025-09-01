 document.querySelectorAll(".btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const parent = btn.closest(".menu-item");

      if (!parent) return; // safety check

      const itemName = parent.querySelector("h3")?.innerText || "Unknown Item";
      const description = parent.querySelector("p")?.innerText || "";
      const priceText = description.match(/₹(\d+)/)?.[1] || "0";
      const price = parseInt(priceText);

      console.log("Sending order:", { itemName, price, description });

      fetch("http://localhost:5000/api/create/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemName, price, description, quantity: 1 }),
      })
        .then((res) => res.json())
        .then((data) => {
          console.log("Response:", data);
          alert("✅ Order saved: " + data.order.itemName);
        })
        .catch((err) => {
          console.error("Error saving order:", err);
          alert("❌ Failed to save order, check console.");
        });
    });
  });