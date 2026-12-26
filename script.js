const url = "https://jsonplaceholder.typicode.com/posts/1";

async function fetchData(callback) {
    const response = await fetch(url);
    const data = await response.json();

    callback(data.title);
}

function displayData(title) {
    document.getElementById("output").textContent = title;
}

document.getElementById("btn").addEventListener("click", function () {
    fetchData(displayData);
});