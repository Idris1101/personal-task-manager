// 1. Mengambil elemen-elemen utama dari halaman HTML berdasarkan ID-nya
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Nama kunci (key) yang digunakan untuk menyimpan data di LocalStorage
const STORAGE_KEY = "my_task_manager_tasks";

// Array di memori untuk menampung daftar tugas (string)
let tasks = [];

// Fungsi untuk menyimpan array `tasks` ke LocalStorage dalam bentuk teks JSON
function saveTasksToStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// Fungsi untuk memuat data tugas dari LocalStorage saat halaman dibuka/di-refresh
function loadTasksFromStorage() {
    const savedData = localStorage.getItem(STORAGE_KEY);

    // Jika ada data tersimpan, ubah kembali dari string JSON menjadi array
    if (savedData) {
        try {
            const parsedTasks = JSON.parse(savedData);
            if (Array.isArray(parsedTasks)) {
                tasks = parsedTasks;
            }
        } catch (error) {
            // Jika data di LocalStorage rusak, reset ke array kosong
            tasks = [];
        }
    }

    // Tampilkan semua tugas yang berhasil dimuat ke dalam daftar HTML
    tasks.forEach(function (taskText) {
        renderTaskItem(taskText);
    });
}

// Fungsi khusus untuk membuat elemen <li> dan menampilkannya ke #taskList
function renderTaskItem(taskText) {
    // Membuat elemen <li> baru untuk item tugas
    const listItem = document.createElement("li");

    // Membuat elemen <span> untuk teks tugas agar aman (tidak memakai innerHTML)
    const taskSpan = document.createElement("span");
    taskSpan.textContent = taskText;

    // Membuat tombol Hapus untuk setiap tugas
    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.textContent = "Hapus";
    deleteBtn.className = "delete-btn";

    // Menghapus tugas dari tampilan HTML dan dari array `tasks` + LocalStorage
    deleteBtn.addEventListener("click", function () {
        // Cari posisi teks tugas ini di dalam array `tasks`
        const taskIndex = tasks.indexOf(taskText);
        if (taskIndex !== -1) {
            tasks.splice(taskIndex, 1);
            saveTasksToStorage();
        }

        // Hapus elemen <li> dari tampilan halaman
        taskList.removeChild(listItem);
    });

    // Menggabungkan teks tugas dan tombol Hapus ke dalam <li>
    listItem.appendChild(taskSpan);
    listItem.appendChild(deleteBtn);

    // Menambahkan <li> ke dalam <ul> (#taskList)
    taskList.appendChild(listItem);
}

// Fungsi untuk menambahkan tugas baru saat tombol diklik atau Enter ditekan
function addTask() {
    // Mengambil teks dari input dan menghapus spasi berlebih di awal/akhir
    const taskText = taskInput.value.trim();

    // Mengecek apakah input kosong; jika kosong, tampilkan peringatan
    if (taskText === "") {
        alert("Silakan tulis tugas terlebih dahulu!");
        taskInput.focus();
        return;
    }

    // Tambahkan tugas baru ke array `tasks` dan simpan ke LocalStorage
    tasks.push(taskText);
    saveTasksToStorage();

    // Tampilkan item tugas baru ke halaman
    renderTaskItem(taskText);

    // Mengosongkan kembali kolom input dan mengembalikan fokus kursor
    taskInput.value = "";
    taskInput.focus();
}

// Menjalankan fungsi addTask() saat tombol "Tambah Tugas" diklik
addTaskBtn.addEventListener("click", addTask);

// Memungkinkan pengguna menekan tombol Enter pada keyboard untuk menambah tugas
taskInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// Memuat tugas tersimpan secara otomatis saat halaman selesai dimuat
loadTasksFromStorage();