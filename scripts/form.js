const select = document.getElementById("productName");
if (select) {
  for (let i = 0; i < products.length; i++) {
    select.innerHTML += '<option value="' + products[i].id + '">' + products[i].name + '</option>';
  }
}

const count = document.getElementById("count");
if (count) {
  let reviews = Number(localStorage.getItem("reviewCount")) || 0;

  if (window.location.search !== "") {
    reviews = reviews + 1;
    localStorage.setItem("reviewCount", reviews);
  }

  count.textContent = "Reviews completed: " + reviews;
}