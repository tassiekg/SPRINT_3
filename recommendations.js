// Sprint #3: Restaurant Recommendation Program

// List of the Oxford restaurants
const restaurants = [
    {
        name: "Bagel & Deli",
        food: "Sandwiches",
        budget: "low",
        occasion: "quick",
        dining: ["dinein", "takeout"]
    },
    {
        name: "Kofenya",
        food: "Coffee",
        budget: "low",
        occasion: "studying",
        dining: ["dinein", "takeout"]
    },
    {
        name: "Paesano's Pasta House",
        food: "Italian",
        budget: "high",
        occasion: "special",
        dining: ["dinein"]
    },
    {
        name: "Steinkeller",
        food: "German",
        budget: "moderate",
        occasion: "friends",
        dining: ["dinein"]
    },
        {
        name: "The Pickle & Pig",
        food: "American",
        budget: "high",
        occasion: "special",
        dining: ["dinein"]
    },
    {
        name: "Sorriso Osteria & Bar",
        food: "Italian",
        budget: "moderate",
        occasion: "friends",
        dining: ["dinein", "takeout"]
    },
    {
        name: "Patterson's Café",
        food: "American",
        budget: "moderate",
        occasion: "friends",
        dining: ["dinein", "takeout"]
    },
    {
        name: "TOUS les JOURS",
        food: "Coffee",
        budget: "low",
        occasion: "studying",
        dining: ["dinein", "takeout"]
    },
    {
        name: "Brick Street Bar",
        food: "American",
        budget: "moderate",
        occasion: "friends",
        dining: ["dinein"]
    },
    {
        name: "Skipper's Pub & Top Deck",
        food: "American",
        budget: "low",
        occasion: "quick",
        dining: ["dinein", "takeout"]
    },
    {
        name: "Mac & Joe's",
        food: "American",
        budget: "moderate",
        occasion: "friends",
        dining: ["dinein", "takeout"]
    },
    {
        name: "Gaslight Brewhouse",
        food: "American",
        budget: "moderate",
        occasion: "friends",
        dining: ["dinein", "takeout"]
    },
    {
        name: "Phan Shin",
        food: "International",
        budget: "moderate",
        occasion: "friends",
        dining: ["dinein", "takeout"]
    },
    {
        name: "Krishna",
        food: "International",
        budget: "moderate",
        occasion: "quick",
        dining: ["dinein", "takeout"]
    },
    {
        name: "Cocina Latina",
        food: "International",
        budget: "moderate",
        occasion: "quick",
        dining: ["dinein", "takeout"]
    },
    {
        name: "Saigon Ơi",
        food: "International",
        budget: "moderate",
        occasion: "friends",
        dining: ["dinein", "takeout"]
    },
    {
        name: "Spring Street Treats",
        food: "Dessert",
        budget: "low",
        occasion: "quick",
        dining: ["dinein", "takeout"]
    },
    {
        name: "Graeter's Ice Cream",
        food: "Dessert",
        budget: "low",
        occasion: "quick",
        dining: ["dinein", "takeout"]
    },
    {
        name: "Insomnia Cookies",
        food: "Dessert",
        budget: "low",
        occasion: "quick",
        dining: ["takeout"]
    }
];


// Function to find restaurant recommendations
function findRecommendations() {

    // INPUT: Collect preferences
    let foodType = document.getElementById("foodType").value;
    let budget = document.getElementById("budget").value;
    let occasion = document.getElementById("occasion").value;
    let dining = document.getElementById("dining").value;
    let results = [];

    // PROCESS: Loop through restaurants
    for (let i = 0; i < restaurants.length; i++) {

        let score = 0;

        // Check food type
        if (foodType === restaurants[i].food || foodType === "any") {
            score++;
        }

        // Check budget
        if (budget === restaurants[i].budget || budget === "any") {
            score++;
        }

        // Check occasion
        if (occasion === restaurants[i].occasion || occasion === "any") {
            score++;
        }

        // Check dining preference
        if (restaurants[i].dining.includes(dining) || dining === "any") {
            score++;
        }

        // Calculate match percentage
        let percentage = (score / 4) * 100;

        // Save the restaurant name and match percentage
        results.push({
            name: restaurants[i].name,
            percentage: percentage
        });
    }

    // Sort restaurants from highest to lowest match
    results.sort(function(a, b) {
        return b.percentage - a.percentage;
    });

    // OUTPUT: Display the top three recommendations
    document.getElementById("match1").value =
        results[0].name + " - " + results[0].percentage + "% Match";

    document.getElementById("match2").value =
        results[1].name + " - " + results[1].percentage + "% Match";

    document.getElementById("match3").value =
        results[2].name + " - " + results[2].percentage + "% Match";
}

// Run function when button is clicked
document.getElementById("findRestaurant").addEventListener("click", findRecommendations);

// Initialize Materialize dropdown menus
    document.addEventListener('DOMContentLoaded', function() {
    var options = {};
    var elems = document.querySelectorAll('select');
    var instances = M.FormSelect.init(elems, options);
});
