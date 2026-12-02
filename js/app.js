

let form = document.querySelector(".formTwo");
let array = JSON.parse(localStorage.getItem("users")) || [];
let carddiv = document.querySelector(".cards");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  info = {
    name: e.target.firstname.value,
    last: e.target.lastname.value,
    phone: e.target.phonenumber.value,
  };
  if(info.phone.length !== 11){
    alert("the phone number must be 11")
  }
  const exist = array.some((phone)=>{
   if (phone.phone  === info.phone) {
    alert("this phone number exist")
   }
  })
  array.push(info);
  localStorage.setItem("users", JSON.stringify(array));
  list(array, carddiv);
});

function list(array, card) {
  card.innerHTML = "";
  array.forEach((element) => {
    array.sort((a, b) => {
      a-b
    });
    let newCard = document.createElement("div");
    newCard.classList.add("styl");
    newCard.innerHTML = `
      <div class="style">
        <h1> ${element.name} </h1>
        <h1> ${element.last} </h1>
      </div>
        <h2 class = "h2"> ${element.phone} </h2>`;

    card.appendChild(newCard);
  });
}
list(array, carddiv);
