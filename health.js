function saveHealth() {
    let data = {
        name: document.getElementById("name").value,
        age: document.getElementById("age").value,
        blood: document.getElementById("blood").value,
        condition: document.getElementById("condition").value,
        allergy: document.getElementById("allergy").value,
        notes: document.getElementById("notes").value
    };

    localStorage.setItem("health", JSON.stringify(data));
    displayHealth();
}

function displayHealth() {
    let data = JSON.parse(localStorage.getItem("health"));
    if (!data) return;

    document.getElementById("display").innerHTML = `
        <p><b>${data.name}</b></p>
        <p><b>${data.age}</b></p>
        <p>Blood: ${data.blood}</p>
        <p>Condition: ${data.condition}</p>
        <p>Allergy: ${data.allergy}</p>
        <p>Notes: ${data.notes}</p>
    `;
}

displayHealth();