fetch("https://fakestoreapi.com/products")
  .then((res) => res.json())
  .then((data) => {
    const output = data
      .map(
        (p) => `
              <div id="card-frame" class="relative border border-gray-300 w-64 p-6 rounded-lg shadow-md hover:shadow-lg flex flex-col h-[28rem] bg-white duration-200">
                <img id="card-img" src="${p.image}" alt="${p.title}" class="w-32 h-32 object-contain mx-auto mb-4">

                <h1 id="card-title" class="text-base font-semibold line-clamp-2 mb-2 text-center">${p.title}</h1>

                <p id="card-price" class="text-amber-500 font-bold text-lg text-center mb-2">$${p.price}</p>

                <p id="card-desc" class="text-sm text-gray-600 overflow-y-auto mb-4" style="max-height: 5rem;">
                  ${p.description}
                </p>

                <button class="mt-auto flex items-center justify-center gap-2 px-4 py-2 rounded-full text-white bg-gray-700 hover:bg-gray-900 duration-200">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-cart" viewBox="0 0 16 16">
                    <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 12H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5M3.102 4l1.313 7h8.17l1.313-7zM5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4m7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4m-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2m7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2"/>
                  </svg>
                  Add to cart
                </button>
              </div>
            `
      )
      .join("");
    document.getElementById("products-card").innerHTML = output;
  });

// script chart
document.addEventListener("DOMContentLoaded", () => {
  fetch("https://fakestoreapi.com/products")
    .then((res) => res.json())
    .then((data) => {
      // Calculate highest and lowest price using Lodash
      const highestPrice = _.maxBy(data, "price").price;
      const lowestPrice = _.minBy(data, "price").price;

      // Chart setup
      const ctx = document.getElementById("avgChart").getContext("2d");

      new Chart(ctx, {
        type: "bar",
        data: {
          labels: ["Highest Price", "Lowest Price"],
          datasets: [
            {
              label: "Product Price Range ($)",
              data: [highestPrice, lowestPrice],
              backgroundColor: [
                "rgba(255, 99, 132, 0.6)",
                "rgba(75, 192, 192, 0.6)",
              ],
              borderColor: ["rgba(255, 99, 132, 1)", "rgba(75, 192, 192, 1)"],
              borderWidth: 1,
            },
          ],
        },
        options: {
          responsive: true,
          scales: {
            y: {
              beginAtZero: true,
            },
          },
          plugins: {
            title: {
              display: true,
              text: "FakeStoreAPI - Highest and Lowest Prices",
            },
          },
        },
      });
    });
});
