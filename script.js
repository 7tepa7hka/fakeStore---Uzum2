const API = "https://fakestoreapi.com/products";
const elPro = document.querySelector(".products");

fetch(API)
  .then((res) => res.json())
  .then((data) => {
    console.log(data);
    showData(data);
  });

//   {
//     "id": 1,
//     "title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
//     "price": 109.95,
//     "description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
//     "category": "men's clothing",
//     "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
//     "rating": {
//         "rate": 3.9,
//         "count": 120
//     }
// }

function showData(data) {
  data.forEach((element) => {
    elPro.innerHTML += `
      <div class="conr1">
        <img
          class="conr1__img1"
          src="${element.image}"
        />
        <h1 class="conr1__price1">Price: ${element.price}$</h1>
        <p class="conr1__description">
          ${element.description.slice(0, 50)}...
        </p>
        <p class="conr1__rating">⭐ ${element.rating.rate} (count: ${
      element.rating.count
    })</p>
      </div>
      `;
  });
}
