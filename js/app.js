let form = document.querySelector(".formTwo");
let array = JSON.parse(localStorage.getItem("users")) || [];
let carddiv = document.querySelector(".cards");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  let user = {
    name: e.target.fullname.value,
    age: e.target.age.value,
    userName: e.target.username.value,
    address: e.target.address.value,
    email: e.target.email.value,
    id: Date.now(),
  };
  array.push(user);
  localStorage.setItem("users", JSON.stringify(array));
  list(array, carddiv);
});

function list(array, cards) {
  carddiv.innerHTML = "";
  array.forEach((item) => {
    const card = document.createElement("div");
    card.classList.add("styl");
    card.setAttribute("id", array.id);
    card.innerHTML = `       
        <h1>FullName : ${item.name} </h1>
        <h1>Age : ${item.age} </h1>
        <h1>UserName : ${item.userName} </h1>
        <h1>Your House Address : ${item.address} </h1>
        <h1>Email : ${item.email} </h1>
        <i class="fa-solid fa-user-minus hi"></i>`;
    cards.appendChild(card);
  });
}
function returns(array, carddiv) {
  carddiv.innerHTML = "";
}
list(array, carddiv);
carddiv.addEventListener("click", (e) => {
  if (e.target.classList.contains("hi")) {
    const delUser = e.target.parentElement.id;
    del(array, delUser);
  }
});
function del(array, item) {
  const filterArray = array.filter((item) => item.id !== Number(item));
  array = filterArray;
  localStorage.clear();
  returns(array, carddiv);

  localStorage.setItem("array", JSON.stringify(filterArray));
}

returns(array, carddiv);
