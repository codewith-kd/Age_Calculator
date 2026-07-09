

let input = document.querySelector(".input");
let btn = document.querySelector("button");
let result = document.querySelector("p");

btn.addEventListener("click", () => {
  if (input.value === "") {
    result.innerHTML = "Plz select your date of birth.";
    return;
  }

  let BirthDate = new Date(input.value);
  let today = new Date();

  let year = today.getFullYear() - BirthDate.getFullYear();
  let month = today.getMonth() - BirthDate.getMonth();
  let day = today.getDate() - BirthDate.getDate();

  if (day < 0) {
    month--;
    let lastMonth = new Date(
      today.getFullYear(),
      today.getMonth(),
      0,
    ).getDate();
    day += lastMonth;
  }
  if (month < 0) {
    year--;
    month += 12;
  }
  result.innerHTML =
    `You are ${year} years, ${month} months & ${day} days old !!`;
});
