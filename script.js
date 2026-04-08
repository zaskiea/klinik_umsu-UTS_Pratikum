// ======================================
// DATA LAYANAN
// ======================================
let nextId = 7;

const services = [
    { id: 1, name: "Spesialis Anak", icon: "👶" },
    { id: 2, name: "Dokter Umum", icon: "🩺" },
    { id: 3, name: "Bedah Mulut", icon: "🦷" },
    { id: 4, name: "Kardiologi", icon: "❤️" },
    { id: 5, name: "Dermatologi", icon: "🧴" },
    { id: 6, name: "Neurologi", icon: "🧠" }
];

const listWrap = document.getElementById("layanan-list");

function saveToStorage() {
    localStorage.setItem("services", JSON.stringify(services));
}

function loadFromStorage() {
    const data = localStorage.getItem("services");

    if (data) {
        services.length = 0;
        services.push(...JSON.parse(data));

        const maxId = services.reduce((max, item) => item.id > max ? item.id : max, 0);
        nextId = maxId + 1;

    } else {
        saveToStorage();
    }
}

// ======================================
// TAMPILKAN DATA KE HALAMAN
// ======================================
function drawServices() {
    let html = "";

    services.forEach(function(service) {
        html += `
        <div class="card">
            <div style="font-size:40px; margin-bottom:15px;">
            ${service.icon}
            </div>
            <h3>${service.name}</h3>
            <p>Layanan medis prioritas dengan standar internasional.</p>
            <button class="btn-remove" data-id="${service.id}">
                Hapus
            </button>
        </div>
        `;
    });

    listWrap.innerHTML = html;
}

// ======================================
// HAPUS DATA
// ======================================
function removeService(id) {
    const index = services.findIndex(item => item.id === id);
    if (index !== -1) {
        services.splice(index, 1);
        saveToStorage();
        drawServices();
    }
}

// ======================================
// TAMBAH DATA
// ======================================
function addService() {
    const input = document.getElementById("input-layanan");
    const value = input.value.trim();

    if (value === "") {
        alert("Nama layanan tidak boleh kosong");
        return;
    }

    const newService = {
        id: nextId++,
        name: value,
        icon: "🏥"
    };
    services.push(newService);
    saveToStorage();
    drawServices();

    input.value = "";
}

// ======================================
// VALIDASI FORM
// ======================================
const form = document.getElementById("form-klinik");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const email = document.getElementById("email").value.trim();
    const umur = document.getElementById("umur").value.trim();
    const poli = document.getElementById("poli").value;
    const jk = document.querySelector('input[name="jk"]:checked');

    const errNama = document.getElementById("error-nama");
    const errEmail = document.getElementById("error-email");
    const errUmur = document.getElementById("error-umur");
    const errPoli = document.getElementById("error-poli");

    // reset error
    errNama.textContent = "";
    errEmail.textContent = "";
    errUmur.textContent = "";
    errPoli.textContent = "";

    let valid = true;

    // VALIDASI NAMA
    if (nama === "") {
        errNama.textContent = "Nama wajib diisi";
        valid = false;
    }

    // VALIDASI EMAIL
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
        errEmail.textContent = "Email wajib diisi";
        valid = false;
    } else if (!emailRegex.test(email)) {
        errEmail.textContent = "Format email tidak valid";
        valid = false;
    }

    // VALIDASI UMUR
    if (umur === "") {
        errUmur.textContent = "Umur wajib diisi";
        valid = false;
    } else if (parseInt(umur) <= 0) {
        errUmur.textContent = "Umur harus lebih dari 0";
        valid = false;
    }

    // VALIDASI POLI
    if (poli === "") {
        errPoli.textContent = "Pilih poli terlebih dahulu";
        valid = false;
    }

    // VALIDASI JENIS KELAMIN
    const errJk = document.getElementById("error-jk");
    errJk.textContent = "";

    if (!jk) {
        errJk.textContent = "Pilih jenis kelamin";
        valid = false;
    }

    // HASIL VALIDASI
    if (valid) {
        alert(`Data berhasil dikirim!`);
        form.reset();
    }
});

// ======================================
// ANIMASI COUNTER
// ======================================
const counters = document.querySelectorAll('.stat-angka');

counters.forEach(function(c) {
    const target = parseInt(c.getAttribute("data-target"));
    let count = 0;

    const update = function() {
        const speed = target / 100;
        if (count < target) {
            count += speed;
            c.innerText = Math.ceil(count);
            setTimeout(update, 20);
        } else {
            c.innerText = target.toLocaleString() + "+";
        }
    };

    update();
});

// ======================================
// EVENT DELEGATION UNTUK REMOVE BUTTON
// ======================================
listWrap.addEventListener("click", function(e) {
    if (e.target.classList.contains("btn-remove")) {
        const id = parseInt(e.target.getAttribute("data-id"));
        removeService(id);
    }
});

// ======================================
// EVENT TAMBAH LAYANAN
// ======================================
document.getElementById("btn-tambah").addEventListener("click", addService);

// ======================================
// INIT
// ======================================
loadFromStorage();
drawServices();