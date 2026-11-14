let form = document.querySelector(".formTwo")
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const userIn = [
    document.querySelector(".name"),
    document.querySelector(".age"),
    document.querySelector(".username"),
    document.querySelector(".pass"),
    document.querySelector(".adress"),
    document.querySelector(".email"),
  ];

  const submit = [document.querySelector(".submit")];
  submit.forEach(() => {
    console.log("hello");
  });
});
