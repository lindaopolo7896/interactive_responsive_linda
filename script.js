const form = document.querySelector(".card-form");
const error_field = document.querySelectorAll(".error-field");
const num_error = document.querySelectorAll(".num-error");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let isValid = true; // reset every submit

  const name = document.querySelector("#name").value.trim();
  const number = document.querySelector("#number").value.trim();
  const spaced = number.match(/.{1,4}/g).join(" ");
  const month = document.querySelector("#month").value.trim();
  const year = document.querySelector("#year").value.trim();
  const cvc = document.querySelector("#cvc").value.trim();
  const card_no = (document.querySelector(".card-no").textContent = spaced);
  const name_card = (document.querySelector(".name-card").textContent =
    name.toUpperCase());
  const month_no = (document.querySelector(".month").textContent = month);
  const year_no = (document.querySelector(".year").textContent = year);
  const cvc_no = (document.querySelector(".cvc").textContent = cvc);

  const isNumbersOnly = (value) => /^\d+$/.test(value);

  error_field.forEach((error) => (error.textContent = ""));
  num_error.forEach((error) => (error.textContent = ""));

  if (!name || !number || !month || !year || !cvc) {
    error_field.forEach((error) => (error.textContent = "Can't be blank"));
    isValid = false;
  }

  if (number && !isNumbersOnly(number)) {
    num_error[0].textContent = "Wrong format, numbers only";
    isValid = false;
  }

  // month, year, cvc checks
  if (month && !isNumbersOnly(month)) {
    num_error[1].textContent = "Numbers only";
    isValid = false;
  }

  if (year && !isNumbersOnly(year)) {
    num_error[2].textContent = "Numbers only";
    isValid = false;
  }

  if (cvc && !isNumbersOnly(cvc)) {
    num_error[3].textContent = "Numbers only";
    isValid = false;
  }

  if (!isValid) return;
});
