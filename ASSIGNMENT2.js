var cart = [];

function addToCart(name, price) {
  var existingItem = null;

  for (var i = 0; i < cart.length; i++) {
    if (cart[i].name === name) {
      existingItem = cart[i];
      break;
    }
  }

  if (existingItem) {
    existingItem.quantity = existingItem.quantity + 1;
  } else {
    cart.push({ name: name, price: price, quantity: 1 });
  }

  renderCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  renderCart();
}

function renderCart() {
  var list = document.getElementById("cart-list");
  var totalDisplay = document.getElementById("total-price");

  list.innerHTML = "";

  if (cart.length === 0) {
    list.innerHTML = '<li class="empty-msg">Your cart is empty.</li>';
    totalDisplay.textContent = "$0.00";
    return;
  }

  var total = 0;

  for (var i = 0; i < cart.length; i++) {
    var item = cart[i];
    var itemTotal = item.price * item.quantity;
    total = total + itemTotal;

    var li = document.createElement("li");

    li.innerHTML =
      '<div class="cart-item-info">' +
        '<strong>' + item.name + '</strong>' +
        '<span>$' + item.price.toFixed(2) + ' x ' + item.quantity + ' = $' + itemTotal.toFixed(2) + '</span>' +
      '</div>' +
      '<button class="remove-btn" onclick="removeFromCart(' + i + ')">Remove</button>';

    list.appendChild(li);
  }

  totalDisplay.textContent = "$" + total.toFixed(2);
}