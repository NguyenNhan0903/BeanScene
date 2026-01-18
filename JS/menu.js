import { products_list } from "./product.js";
console.log(products_list);

function displayProduct(product) {
  const productContainer = document.querySelector(".product-container");
  productContainer.innerHTML = "";

  product.forEach((item) => {
    console.log(item);
    const template = `
      <div class="product-child">
        <img class="product-img" src=${item.image} alt="" />
        <h1 class="product-name">${item.name}</h1>
        <p class="product-desc">${item.description}</p>
        <h1 class="product-price">${item.unit}${item.price}</h1>
        <a href="#">
          <button class="btn-hover color-4">Order Now</button>
        </a>
      </div>

`;

    productContainer.insertAdjacentHTML("beforeend", template);
  });
}
displayProduct(products_list);

const searchInput = document.querySelector(".product-search input");
const searchBtn = document.querySelector(".product-search button");

function searchProduct() {
  const value = searchInput.value.toLowerCase();
  const filterProduct = products_list.filter(
    (item) =>
      item.name.toLowerCase().includes(value) ||
      item.description.toLowerCase().includes(value)
  );
  displayProduct(filterProduct);
}
searchBtn.addEventListener("click", () => {
  searchProduct();
});

searchInput.addEventListener("keydown", (event) => {
  console.log(event);
  if (event.key == "Enter") {
    searchProduct();
  }
});
