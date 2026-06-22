async function fetchproducts() {
    try {
        let response = await fetch("https://dummyjson.com/products");
        let data = await response.json();

        const template = document.getElementById("product-template");
        const container = document.getElementById("products");

        data.products.forEach(x => {

            const clone = template.content.cloneNode(true);

            clone.querySelector(".title").textContent = x.title;
            clone.querySelector(".price").textContent = "Price: $" + x.price;
            clone.querySelector(".image").src = x.thumbnail;
            clone.querySelector(".description").textContent = x.description;

            const productDiv = clone.querySelector(".product");

            productDiv.addEventListener("click", function () {
                location.href = "products.html?id=" + x.id;
            });

            container.appendChild(clone);
        });

    }
    catch (error) {
        console.error(error);
    }
}

async function searchProducts() {

    let value = document.getElementById("searchInput").value;

    let response = await fetch(
        "https://dummyjson.com/products/search?q=" + value
    );

    let data = await response.json();

    const container = document.getElementById("products");
    const template = document.getElementById("product-template");

    container.innerHTML = "";

    data.products.forEach(x => {

        const clone = template.content.cloneNode(true);

        clone.querySelector(".title").textContent = x.title;
        clone.querySelector(".price").textContent = "Price: $" + x.price;
        clone.querySelector(".image").src = x.thumbnail;
        clone.querySelector(".description").textContent = x.description;

        const productDiv = clone.querySelector(".product");

        productDiv.addEventListener("click", function () {
            location.href = "products.html?id=" + x.id;
        });

        container.appendChild(clone);
    });
}

fetchproducts();

console.log("start");

setTimeout(() => {
    console.log("Middle");
}, 2000);

console.log("End");