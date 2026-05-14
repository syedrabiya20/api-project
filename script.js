const productsDiv = document.getElementById("products");

fetch("https://fakestoreapi.com/products")

.then(response => response.json())

.then(data => {

  data.forEach(product => {

    productsDiv.innerHTML += `

      <div class="card">

        <img src="${product.image}" alt="product">

        <h3>${product.title}</h3>

        <p class="price">$${product.price}</p>

      </div>

    `;
  });

})

.catch(error => {

  console.log("Error:", error);

});