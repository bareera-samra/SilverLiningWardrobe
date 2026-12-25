// JavaScript for Checkout, Login / Sign-up, Contact and FAQ
const CART_KEY = "cart";       // must match the Cart page
const USERS_KEY = "slwUsers";  // demo accounts

const $ = id => document.getElementById(id);
const value = id => $(id).value.trim();
const isEmail = text => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text);

// Read a list from localStorage; bad or missing data gives an empty list
function load(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return Array.isArray(data) ? data : [];
  } catch (error) {
    return [];
  }
}

// Show or clear one field's error. Returns true if the field is valid.
function check(id, valid, message) {
  $(id).setAttribute("aria-invalid", !valid);
  $(id + "-err").textContent = valid ? "" : message;
  return valid;
}

// Run a form's checks on submit and focus the first invalid field
function onValidSubmit(formId, validate, success) {
  const form = $(formId);
  if (!form) return; // this form is not on the current page
  form.addEventListener("submit", event => {
    event.preventDefault();
    const msg = form.querySelector(".msg");
    if (msg) msg.textContent = "";
    if (validate().every(Boolean)) success(form, msg);
    else form.querySelector('[aria-invalid="true"]').focus();
  });
}

function say(msg, text, good) {
  msg.textContent = text;
  msg.className = good ? "msg success" : "msg err";
}

/* ---------- Checkout ---------- */
if ($("checkout-form")) {
  const cart = load(CART_KEY).filter(item => item && Number(item.price) >= 0);
  $("empty").hidden = cart.length > 0;
  $("checkout").hidden = cart.length === 0;
  let total = 0;
  cart.forEach(item => {
    const qty = Number(item.qty || item.quantity || 1);
    const line = Number(item.price) * qty;
    total += line;
    const li = document.createElement("li");
    li.textContent = `${item.name} × ${qty}: Rs ${line.toLocaleString()}`;
    $("items").appendChild(li);
  });
  $("total").textContent = "Rs " + total.toLocaleString();
}

onValidSubmit("checkout-form", () => [
  check("name", value("name").length >= 2, "Enter your full name."),
  check("email", isEmail(value("email").toLowerCase()), "Enter an email like name@example.com."),
  check("phone", /^\+?[\d\s-]+$/.test(value("phone")) && value("phone").replace(/\D/g, "").length >= 10, "Enter a phone number with at least 10 digits."),
  check("address", value("address").length >= 5, "Enter your street address."),
  check("city", value("city").length >= 2, "Enter your city."),
  check("postal", /^\d{5}$/.test(value("postal")), "Enter a 5-digit postal code.")
], () => {
  $("done").textContent = `Thank you, ${value("name")}. Your demo order (${$("total").textContent}) is confirmed. No payment was taken.`;
  $("done").hidden = false;
  $("checkout").hidden = true;
  localStorage.removeItem(CART_KEY);
  $("done").focus();
});

/* ---------- Sign-up and login ---------- */
const rules = {
  len: p => p.length >= 8,
  cap: p => /[A-Z]/.test(p),
  num: p => /\d/.test(p),
  sym: p => /[^A-Za-z0-9\s]/.test(p)
};
if ($("s-pass")) {
  $("s-pass").addEventListener("input", () => {
    for (const key in rules) $("r-" + key).classList.toggle("ok", rules[key]($("s-pass").value));
  });
}

onValidSubmit("signup-form", () => [
  check("s-name", value("s-name").length >= 2, "Enter your name."),
  check("s-email", isEmail(value("s-email").toLowerCase()), "Enter a valid email."),
  check("s-pass", Object.values(rules).every(rule => rule($("s-pass").value)), "Meet all four password requirements.")
], (form, msg) => {
  const email = value("s-email").toLowerCase();
  const users = load(USERS_KEY);
  if (users.some(user => user.email === email)) return say(msg, "That email already has an account. Log in instead.", false);
  users.push({ name: value("s-name"), email: email, password: $("s-pass").value });
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  form.reset();
  document.querySelectorAll("#rules li").forEach(li => li.classList.remove("ok"));
  say(msg, "Demo account created. You can log in now.", true);
});

onValidSubmit("login-form", () => [
  check("l-email", isEmail(value("l-email").toLowerCase()), "Enter a valid email."),
  check("l-pass", $("l-pass").value !== "", "Enter your password.")
], (form, msg) => {
  const email = value("l-email").toLowerCase();
  const user = load(USERS_KEY).find(u => u.email === email && u.password === $("l-pass").value);
  if (!user) return say(msg, "Email or password is incorrect.", false);
  form.reset();
  say(msg, `Welcome back, ${user.name}. (Demo login)`, true);
});

/* ---------- Contact ---------- */
onValidSubmit("contact-form", () => [
  check("c-name", value("c-name").length >= 2, "Enter your name."),
  check("c-email", isEmail(value("c-email").toLowerCase()), "Enter a valid email."),
  check("c-subject", value("c-subject") !== "", "Enter a subject."),
  check("c-message", value("c-message").length >= 10, "Write at least 10 characters.")
], (form, msg) => {
  form.reset();
  say(msg, "Demo success: your message passed all checks. No email was sent.", true);
});

/* ---------- FAQ accordion ---------- */
document.querySelectorAll(".faq-q").forEach(button => {
  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", !open);
    $(button.getAttribute("aria-controls")).hidden = open;
  });
});
