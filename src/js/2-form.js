const formState = {
  email: '',
  message: '',
};

const form = document.querySelector(".feedback-form");
const localStorageKey = "feedback-form-state";

form.addEventListener("input", (event) => {
  const { name, value } = event.target;
  formState[name] = value.trim();
  localStorage.setItem(localStorageKey, JSON.stringify(formState));
});

const savedData = JSON.parse(localStorage.getItem(localStorageKey));
if (savedData) {
  formState.email = savedData.email ?? '';
  formState.message = savedData.message ?? '';
  form.elements.email.value = formState.email;
  form.elements.message.value = formState.message;
}


form.addEventListener("submit", (event) => {
  event.preventDefault();
if (formState.email === "" || formState.message === "") {
  alert("Please fill in all the fields!");
  return;
  }
  console.log(formState);

  localStorage.removeItem(localStorageKey);
  formState.email = '';
  formState.message = '';
  form.reset();
});