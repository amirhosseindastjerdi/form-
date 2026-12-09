let newBalance = document.querySelector(".remining");
let form = document.querySelector("#bale");
let depositAmount = document.querySelector("#deposit");
let withDraw = document.querySelector("#withDraw");
let hideButton = document.querySelector(".hideBalance");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let initialBalance = e.target.Balance.value;
  
  let account = factory(initialBalance);

  account.getBalance();

  depositAmount.addEventListener("submit", (e) => {
    e.preventDefault();
    let depositAmount = e.target.Amountdepo.value;
    account.deposit(depositAmount);
  });

  withDraw.addEventListener("submit", (e) => {
    e.preventDefault();
    let withDrawAmount = e.target.amount.value;
    account.withDraw(withDrawAmount);
  });
});

function factory(initialbalance) {
  let balance = initialbalance;
  return {
    deposit(amount) {
      balance += amount;

      newBalance.innerHTML = ` You deposited ${amount} , Remining balance ${balance}`;
    },
    withDraw(amount) {
      if (amount > balance) {
        newBalance.innerHTML = "Error";
      } else {
        balance -= amount;
        newBalance.innerHTML = `Deducted amount ${amount} , Remining balance ${balance}`;
      }
    },
    getBalance() {
      newBalance.innerHTML = `${balance}$`;
    },
  };
}

hideButton.addEventListener("click", (e) => {
  newBalance.classList.toggle("hide");
});
