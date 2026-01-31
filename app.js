const productList = document.getElementById("product-list");

function createCard(product) {
  return `
    <div class="card">
      <img src="${product.img}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>${product.price}</p>
      <button>Sotib olish</button>
    </div>
  `;
}

fetch("data.json")
  .then(response => response.json())
  .then(data => {
    data.forEach(product => {
      productList.innerHTML += createCard(product);
    });
  })
  .catch(error => {
    console.error("Xatolik:", error);
  });
