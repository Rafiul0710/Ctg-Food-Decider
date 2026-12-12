
let foods = [
    {
        name: "Mezbani Beef",
        category: "traditional",
        details: "A famous traditional Chittagong dish."
    },
    {
        name: "Orosh Biryani",
        category: "traditional",
        details: "A famous traditional Chittagong dish."
    },
    {
        name: "Kala Bhuna",
        category: "traditional",
        details: "Delicious spicy beef curry."
    },
    {
        name: "Akhni",
        category: "traditional",
        details: "A popular aromatic rice dish."
    },
    {
        name: "Fuchka",
        category: "street",
        details: "A popular spicy street snack."
    },
    {
        name: "Chotpoti",
        category: "street",
        details: "A tasty chickpea-based snack."
    },
    {
        name: "Belpuri",
        category: "street",
        details: "A popular spicy street snack."
    },
    {
        name: "Chicken Burger",
        category: "fast",
        details: "A delicious fast food choice."
    },
    {
        name: "Pizza",
        category: "fast",
        details: "A popular cheesy fast food."
    },
    {
        name: "Swarma",
        category: "fast",
        details: "A popular cheesy fast food."
    }
];

function decideFood() {

    let category = document.getElementById("category").value;

    let filteredFoods = foods.filter(function(food) {
        return category === "all" ||
               food.category === category;
    });

    let randomIndex = Math.floor(
        Math.random() * filteredFoods.length
    );

    let selectedFood = filteredFoods[randomIndex];

    document.getElementById("foodName").innerText =
        selectedFood.name;

    document.getElementById("foodDetails").innerText =
        selectedFood.details;
}
