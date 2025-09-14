const API_URL = "crud.php";

document.getElementById("crudForm").addEventListener("submit", saveUser);

function fetchUsers() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            const table = document.getElementById("userTable");
            table.innerHTML = "";
            data.forEach(user => {
                table.innerHTML += `
                    <tr>
                        <td>${user.name}</td>
                        <td>${user.email}</td>
                        <td>${user.phone}</td>
                        <td>${user.gender}</td>
                        <td>${user.location}</td>
                        <td>
                            <button class="edit-btn" onclick='editUser(${JSON.stringify(user)})'>Edit</button>
                            <button class="delete-btn" onclick='deleteUser(${user.id})'>Delete</button>
                        </td>
                    </tr>
                `;
            });
        });
}

function saveUser(e) {
    e.preventDefault();
    const id = document.getElementById("userId").value;
    const user = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        gender: document.getElementById("gender").value,
        location: document.getElementById("location").value
    };
    if (id) user.id = id;

    fetch(API_URL, {
        method: id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user)
    })
    .then(res => res.json())
    .then(() => {
        document.getElementById("crudForm").reset();
        document.getElementById("userId").value = "";
        fetchUsers();
    });
}

function editUser(user) {
    document.getElementById("userId").value = user.id;
    document.getElementById("name").value = user.name;
    document.getElementById("email").value = user.email;
    document.getElementById("phone").value = user.phone;
    document.getElementById("gender").value = user.gender;
    document.getElementById("location").value = user.location;
}

function deleteUser(id) {
    if (confirm("Are you sure you want to delete this record?")) {
        fetch(API_URL, {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id })
        })
        .then(res => res.json())
        .then(() => fetchUsers());
    }
}

fetchUsers();
