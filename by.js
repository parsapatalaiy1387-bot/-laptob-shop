
  function addToCart(name, price,image) {
    let cart = JSON.parse(localStorage.getItem("cart") || "[]");

    let found = cart.find(function(item) {
      return item.name === name;
    });

    if (found) {
      found.qty += 1;
    } else {
      cart.push({ name: name, price: price,image:image, qty: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("ایول خریدیش ");
    updateCount();
  }

  function updateCount() {
    let cart = JSON.parse(localStorage.getItem("cart") || "[]");
    let count = 0;
    cart.forEach(function(item) { count += item.qty; });
    document.getElementById("cart-count").textContent = count;
  }

  updateCount();
