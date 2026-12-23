
let form = document.getElementById("bookForm");

let table = document.getElementById("tableBody");

let total = 0;

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let id = document.getElementById("id").value;
    let name = document.getElementById("name").value;
    let author = document.getElementById("author").value;
    let type = document.getElementById("type").value;
    let price = Number(document.getElementById("price").value);

    console.log(id, name, author, type, price);

    let row = document.createElement("tr");

    row.innerHTML = `
        <td>${id}</td>
        <td>${name}</td>
        <td>${author}</td>
        <td>${type}</td>
        <td>${price}</td>
    `;

    table.appendChild(row);

    total = total + price;

    document.getElementById("total").innerText = total;
form.reset();

});
