let form = document.querySelector(".formTwo");
let array = [];
form.addEventListener("submit", (e) => {
  let user = {
    name: e.target.fullname.value,
    age: e.target.age.value,
    userName: e.target.username.value,
    address: e.target.address.value,
    email: e.target.email.value,
  };
  array.push(user);
  array.forEach((item) => {
    console.log("hello ", item.name, " wellcome to our websit");
  });
  e.preventDefault();
});
