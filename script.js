// Практична робота №8 — JavaScript для інтерактивного Wishlist
const themeToggle = document.getElementById("theme-toggle");
const wishForm = document.getElementById("wish-form");
const cardsGrid = document.getElementById("cards-grid");
const wishCount = document.getElementById("wish-count");

console.log("[Wishlist JS] Сторінку завантажено. Елементів у списку:", cardsGrid.children.length);

// 1. Зміна стилів: перемикання світлої / темної теми
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    themeToggle.textContent = isDark ? "Світла тема" : "Темна тема";
    console.log("[Theme] Активна тема:", isDark ? "dark" : "light");
});

// 2. Обробка подій (делегування кліку на кнопки "Хочу")
cardsGrid.addEventListener("click", (event) => {
    if (event.target.classList.contains("btn-like")) {
        event.target.classList.toggle("liked");
        const isLiked = event.target.classList.contains("liked");
        event.target.textContent = isLiked ? "♥ В обраному" : "♡ Хочу";
        console.log("[Like] Статус картки змінено:", isLiked);
    }
});

// 3. Динамічне створення елементів DOM через форму
function updateCounter() {
    wishCount.textContent = cardsGrid.querySelectorAll(".card").length;
}

wishForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = document.getElementById("wish-title").value.trim();
    const tag = document.getElementById("wish-tag").value.trim();
    const price = Number(document.getElementById("wish-price").value);

    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
        <div class="card-content">
            <span class="tag">${tag}</span>
            <h3>${title}</h3>
            <p class="desc">Додано користувачем через JavaScript-форму.</p>
            <div class="card-footer">
                <span class="price">${price.toLocaleString("uk-UA")} грн</span>
                <button class="btn-like" type="button">♡ Хочу</button>
            </div>
        </div>
    `;

    cardsGrid.appendChild(card);
    updateCounter();
    wishForm.reset();
    console.log("[Add] Додано нову картку:", { title, tag, price });
});