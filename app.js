// works with event deligation

document.getElementById("product-box").addEventListener("click", (e) => {
  const btn = e.target.tagName === "BUTTON";
  if (btn) {
    const productImage =
      e.target.parentNode.parentNode.children[0].children[0].getAttribute(
        "src"
      );
    const productName =
      e.target.parentNode.parentNode.children[1].children[1].innerText;
    const productPrice =
      e.target.parentNode.parentNode.children[1].children[2].innerText;

    //   cart container
    const cartContainer = document.getElementById("cart-container");
    // create a div
    const div = document.createElement("div");
    div.className =
      "cart mb-3 flex items-center justify-between bg-gray-300 px-2 rounded";
    div.innerHTML = `
            <img src="${productImage}" class="rounded-xl w-10" />
            <div>
                <h2>${productName}</h2>
                <h4>Price: ${productPrice}</h4>
            </div>
    `;
    cartContainer.appendChild(div);

    //price calculation
    const totalPrice = document.getElementById("total-price").innerText;
    const totalQuantity = document.getElementById("total-quantity").innerText;

    document.getElementById("total-price").innerText =
      Number(totalPrice) + Number(productPrice);
    document.getElementById("total-quantity").innerText =
      Number(totalQuantity) + 1;
  }
});

document.getElementById("clear-data").addEventListener("click", () => {
  const cartContainer = document.getElementById("cart-container");
  cartContainer.innerHTML = "";
  document.getElementById("total-price").innerText = 0;
  document.getElementById("total-quantity").innerText = 0;
});
