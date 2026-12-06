let form = document.querySelector(".formTwo");
let array = JSON.parse(localStorage.getItem("users")) || [];
let carddiv = document.querySelector(".cards");
let searchBox = document.querySelector("#searchBox");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  info = {
    name: e.target.firstname.value,
    last: e.target.lastname.value,
    phone: e.target.phonenumber.value,
    id: Date.now(),
  };
  const exist = array.some((phone) => {
    if (phone.phone === info.phone) {
      alert("this phone number exist");
    }
  });
  if (info.phone.length !== 11) {
    alert("the phone number must be 11");
  } else {
    array.push(info);
    localStorage.setItem("users", JSON.stringify(array));
    list(array, carddiv);
  }
});

function list(array, card) {
  card.innerHTML = "";
  array.forEach((element) => {
    let newCard = document.createElement("div");
    newCard.classList.add("styl");
    newCard.setAttribute("id", element.id);
    newCard.innerHTML = `
      <div class="style">
        <h1> ${element.name} </h1>
        <h1> ${element.last} </h1>
      </div>
        <h2 class = "h2"> ${element.phone} </h2>
        <i class="delete">delete</i>`;

    card.appendChild(newCard);
  });
}
list(array, carddiv);
carddiv.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete")) {
    const userId = e.target.parentElement.id;
    deleteBtn(userId);
  }
});
function deleteBtn(userId) {
  array = array.filter((user) => user.id !== Number(userId));

  console.log(array);
  list(array, carddiv);
  localStorage.setItem("users", JSON.stringify(array));
}

searchBox.addEventListener("input", (e) => {
  let userSearch = e.target.value;
  box(userSearch);
});

function box(username) {
  let filter = array.filter(
    (user) => user.name.toLowerCase().includes(username) || user.last.toLowerCase().includes(username),
  );
  list(filter, carddiv);
}
