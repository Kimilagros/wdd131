const products = [
  {
    id: "fc-1888",
    name: "flux capacitor",
    averagerating: 4.5
  },
  {
    id: "fc-2050",
    name: "power laces",
    averagerating: 4.7
  },
  {
    id: "fs-1987",
    name: "time circuits",
    averagerating: 3.5
  },
  {
    id: "ac-2000",
    name: "low voltage reactor",
    averagerating: 3.9
  },
  {
    id: "jj-1969",
    name: "warp equalizer",
    averagerating: 5.0
  }
];

document.getElementById("currentyear").textContent = new Date().getFullYear();
document.getElementById("lastModified").textContent = "Last Modification: " + document.lastModified;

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