let currentMenu = 0;

let menus = [

    // PAGE 1 - MAINS
    `
    <h1>mains</h1>

    <div class="food-item top-food">
        <img src="images/lavander_herb_bread.png">

        <div class="food-text">
            <h3>Lavender Herb Bread</h3>
            <p>
                A freshly baked artisan bread infused with
                fragrant lavender and herbs, served warm
                with butter.
            </p>
        </div>
    </div>

    <div class="food-item bottom-food">
        <div class="food-text">
            <h3>Lemon Blossom Pasta</h3>
            <p>
                Creamy pasta flavored with fresh lemon
                and edible flower petals for a light,
                floral finish.
            </p>
        </div>

        <img src="images/lemon_blossom_pasta.png">
    </div>
    `,

    // PAGE 2 - REPLACE WITH YOUR NEXT TWO FOODS
    `
    <h1>sides</h1>

    <div class="food-item top-food">
        <img src="images/berry_blossom_yogurt.png">

        <div class="food-text">
            <h3>Berry Blossom Yogurt</h3>
            <p>Creamy yogurt topped with fresh berries, honey, and edible flowers for a refreshing side.</p>
        </div>
    </div>

    <div class="food-item bottom-food">
        <div class="food-text">
            <h3>Garden Petal Salad</h3>
            <p>A crisp salad of mixed greens, colorful edible flowers, and a light citrus vinaigrette.</p>
        </div>

        <img src="images/garden_petal_salad.png">
    </div>
    `,

    // PAGE 3 - REPLACE WITH YOUR NEXT TWO FOODS
    `
    <h1>desserts</h1>

    <div class="food-item top-food">
        <img src="images/rose_vanilla_panna_cotta.png">

        <div class="food-text">
            <h3>Rose Vanilla Panna Cotta</h3>
            <p>A silky vanilla panna cotta delicately infused with rose petals and served with berry sauce.</p>
        </div>
    </div>

    <div class="food-item bottom-food">
        <div class="food-text">
            <h3>Lavender Cheesecake</h3>
            <p>A smooth cheesecake flavored with culinary lavender, offering a subtle floral aroma and creamy texture.</p>
        </div>

        <img src="images/lavander-cheesecake.png">
    </div>
    `,

    // PAGE 4 - REPLACE WITH YOUR LAST TWO FOODS
    `
    <h1>drinks</h1>

    <div class="food-item top-food">
        <img src="images/hibiscus_bloom_latte.png">

        <div class="food-text">
            <h3>Hibiscus Bloom Latte</h3>
            <p>A chilled layered latte with a hint of hibiscus, creating a floral twist on a classic coffee drink.</p>
        </div>
    </div>

    <div class="food-item bottom-food">
        <div class="food-text">
            <h3>Chamomile Citrus Tea</h3>
            <p>A soothing tea brewed with chamomile blossoms and fresh citrus for a calming, refreshing drink.</p>
        </div>

        <img src="images/chamomile_citrus_tea.png">
    </div>
    `
];

function showMenu() {
    document.getElementById("menu").innerHTML = menus[currentMenu];

    // HIDE PREVIOUS BEE ON FIRST MENU
    document.querySelector(".previous-button").classList.toggle(
        "hidden",
        currentMenu === 0
    );

    // HIDE NEXT BEE ON LAST MENU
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