
  // خواندن سبد خرید از حافظه مرورگر
  let cart = JSON.parse(localStorage.getItem("cart") || "[]");
  let box = document.getElementById("orders");
  let totalBox = document.getElementById("order-total");

  if (cart.length === 0) {
    box.innerHTML = "<div class='empty'><p>هنوز چیزی نخریدی!</p></div>";
  } else {
    let total = 0;
    cart.forEach(function(item) {
      total += item.price * item.qty;
      box.innerHTML += "<div class='order-item'>" +
        "<img src='" + item.image + "' alt='" + item.name + "'>" +
        "<h3>" + item.name + "</h3>" +
        "<p>" + item.price + " تومان</p>" +
        "<p>تعداد: " + item.qty + "</p>" +
        "<p>جمع این محصول: " + (item.price * item.qty) + " تومان</p>" +
        "</div>";
    });
    totalBox.innerHTML = "<h2>جمع کل خرید: " + total + " تومان</h2>";
  }
