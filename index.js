const form = document.getElementById("form");
const name1 = document.getElementById("name");
const password = document.getElementById("password");
const submit = document.getElementById("submit");
const disp = document.getElementById("disp");
const toggle = document.getElementById("toggle");
const fill = document.getElementById("fill");
const NAME_KEY = "eratings-name";

try {
    name1.value = localStorage.getItem(NAME_KEY) || "";
} catch (e) {}
if (name1.value) password.focus();

const fail = (message, field) => {
    disp.textContent = message;
    [name1, password].forEach(input => input.classList.toggle("bad", input === field));
    form.classList.remove("shake");
    void form.offsetWidth;
    form.classList.add("shake");
    field.focus();
};

const clear = () => {
    disp.textContent = "";
    name1.classList.remove("bad");
    password.classList.remove("bad");
};

form.addEventListener("submit", e => {
    e.preventDefault();
    const x = name1.value.trim();
    const y = password.value;
    if (!x) return fail("Please enter your name.", name1);
    if (!y) return fail("Please enter your password.", password);
    if (y !== "karthik16") {
        password.select();
        return fail("Wrong password. Please try again.", password);
    }
    clear();
    try {
        localStorage.setItem(NAME_KEY, x);
    } catch (err) {}
    submit.disabled = true;
    submit.textContent = "Signing in...";
    window.location = "../index.html";
});

[name1, password].forEach(input => input.addEventListener("input", clear));

toggle.addEventListener("click", () => {
    const show = password.type === "password";
    password.type = show ? "text" : "password";
    toggle.textContent = show ? "Hide" : "Show";
    toggle.setAttribute("aria-label", show ? "Hide password" : "Show password");
    toggle.setAttribute("aria-pressed", String(show));
    password.focus();
});

fill.addEventListener("click", () => {
    password.value = "karthik16";
    clear();
    if (name1.value.trim()) submit.focus();
    else name1.focus();
});
