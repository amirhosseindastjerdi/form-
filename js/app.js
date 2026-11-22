let form = document.querySelector(".formTwo");
let array = [];
let carddiv = document.querySelector(".cards");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  let user = {
    name: e.target.fullname.value,
    age: e.target.age.value,
    userName: e.target.username.value,
    address: e.target.address.value,
    email: e.target.email.value,
  };
  carddiv.innerHTML = "";
  array.push(user);
  list(array, carddiv);
});

function list(array, cards) {
  

  array.forEach((item) => {
    const card = document.createElement("div");
    card.classList.add("styl")
    card.innerHTML = `       
        <h1>FullName : ${item.name} </h1>
        <h1>Age : ${item.age} </h1>
        <h1>UserName : ${item.userName} </h1>
        <h1>Your House Address : ${item.address} </h1>
        <h1>Email : ${item.email} </h1>`;
    cards.appendChild(card);
  });
}
