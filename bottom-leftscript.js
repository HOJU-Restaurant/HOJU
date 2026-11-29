let currentMenu = 0;

let menus = [

    // PAGE 1 - MAINS
    `
    <h1>MAINS</h1>

    <div class="food-container">

        <div class="food-item">
            <img src="images/teriyaki_chicken.png">

            <div class="food-info">
                <h2>Teriyaki Chicken</h2>
                <p>
                    Grilled chicken coated in a sweet and savory
                    teriyaki sauce made with soy sauce, sugar,
                    and seasonings.
                </p>
            </div>
        </div>

        <div class="food-item">
            <img src="images/chicken_katsu.png">

            <div class="food-info">
                <h2>Chicken Katsu</h2>
                <p>
                    A crispy breaded chicken cutlet that is
                    deep-fried and served with Japanese
                    katsu sauce.
                </p>
            </div>
        </div>

    </div>
    `,

    // PAGE 2
    `
    <h1>SIDES</h1>

    <div class="food-container">

        <div class="food-item">
            <img src="images/gyoza.png">

            <div class="food-info">
                <h2>Gyozza</h2>
                <p>Japanese dumplings filled with seasoned meat and vegetables, then pan-fried until crispy and golden.</p>
            </div>
        </div>

        <div class="food-item">
            <img src="images/takoyaki.png">

            <div class="food-info">
                <h2>Takoyaki</h2>
                <p>Round savory snacks made from batter and filled with octopus, then topped with takoyaki sauce and mayonnaise.</p>
            </div>
        </div>

    </div>
    `,

    // PAGE 3
    `
    <h1>DESSERTS</h1>

    <div class="food-container">

        <div class="food-item">
            <img src="images/taiyaki.png">

            <div class="food-info">
                <h2>Taiyaki</h2>
                <p>A fish-shaped Japanese 
cake made from sweet batter and filled with red bean paste, custard, or chocolate.</p>
            </div>
        </div>

        <div class="food-item">
            <img src="images/matcha_cheesecake.png">

            <div class="food-info">
                <h2>Matcha Cheesecake</h2>
                <p>A rich and creamy cheesecake flavored with matcha green tea and a buttery crust.</p>
            </div>
        </div>

    </div>
    `,

    // PAGE 4
    `
    <h1>DRINKS</h1>

    <div class="food-container">

        <div class="food-item">
            <img src="images/yuzu_lemonade.png">

            <div class="food-info">
                <h2>Yuzu Lemonade</h2>
                <p>A refreshing citrus drink made with yuzu and lemon juice, sweetened with sugar or honey.</p>
            </div>
        </div>

        <div class="food-item">
            <img src="images/matcha_milktea.png">

            <div class="food-info">
                <h2>Matcha Milk Tea</h2>
                <p>A creamy beverage made from matcha green tea powder, milk, and a sweetener.</p>
            </div>
        </div>

    </div>
    `
];


function showMenu() {
    document.getElementById("menu").innerHTML = menus[currentMenu];

    // HIDE PREVIOUS FISH ON FIRST PAGE
    document.querySelector(".previous-button").classList.toggle(
        "hidden",
        currentMenu === 0
    );

    // HIDE NEXT FISH ON LAST PAGE
    document.querySelector(".next-button").classList.toggle(
        "hidden",
        currentMenu === menus.length - 1
    );
}


function nextMenu() {
    if (currentMenu < menus.length - 1) {
        currentMenu++;
        showMenu();
    }
}


function previousMenu() {
    if (currentMenu > 0) {
        currentMenu--;
        showMenu();
    }
}


showMenu();