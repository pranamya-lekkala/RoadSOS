function goTo(page) {
    window.location.href = page;
}
function addContact() {
    let div = document.createElement("div");
    div.innerHTML = `<input placeholder="Phone Number">`;
    document.getElementById("contacts").appendChild(div);
}

function saveContacts() {
    let inputs = document.querySelectorAll("#contacts input");
    let contacts = [];

    inputs.forEach(input => {
        if (input.value) contacts.push(input.value);
    });

    localStorage.setItem("contacts", JSON.stringify(contacts));
    alert("Contacts saved");
}