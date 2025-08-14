const API_URL = "https://4dc00007c4a8.ngrok-free.app"; 

document.addEventListener("DOMContentLoaded", () => {
    const highlights = [
        "Lush paddy fields and coconut groves",
        "Sri Lakshmi Narasimhaswamy Temple attracts devotees year-round",
        "Peaceful rural life away from city noise",
        "Close to Vijayawada for easy travel",
        "Rich Telugu cultural heritage and festivals"
    ];

    const list = document.getElementById("highlight-list");
    highlights.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
    });

    // Example fetch from backend
    fetch(`${API_URL}/items`)
        .then(response => response.json())
        .then(data => console.log("Items from backend:", data))
        .catch(error => console.error("Error fetching items:", error));
});
