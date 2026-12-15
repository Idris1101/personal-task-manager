// 1. Mengambil elemen-elemen utama dari halaman HTML berdasarkan ID-nya
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Nama kunci (key) yang digunakan untuk menyimpan data di LocalStorage
const STORAGE_KEY = "my_task_manager_tasks";

// Array di memori untuk menampung objek tugas: { text: string, completed: boolean, createdAt: string }
let tasks = [];

// Fungsi untuk memformat tanggal dan waktu saat tugas dibuat
function formatCreatedAt(dateObj = new Date()) {
    const tanggal = dateObj.toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
    const waktu = dateObj.toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit"
    });
    return `Dibuat: ${tanggal}, ${waktu}`;
}

// Fungsi untuk menyimpan array `tasks` ke LocalStorage dalam bentuk string JSON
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
                tasks = parsedTasks.map(function (item) {
                    return {
                        text: item.text,
                        completed: Boolean(item.completed),
                        createdAt: item.createdAt || "Dibuat: -"
                    };
                });
            }
        } catch (error) {
            // Jika data di LocalStorage rusak, reset ke array kosong
            tasks = [];
        }
    }

    // Tampilkan semua tugas yang berhasil dimuat ke dalam daftar HTML
    tasks.forEach(function (taskObj) {
        renderTaskItem(taskObj);
    });
}

// Fungsi khusus untuk membuat elemen <li> dan menampilkannya ke #taskList
function renderTaskItem(taskObj) {
    // Membuat elemen <li> baru untuk item tugas
    const listItem = document.createElement("li");

    // Jika tugas sudah selesai, tambahkan class "completed" pada <li>
    if (taskObj.completed) {
        listItem.classList.add("completed");
    }

    // Membuat wadah untuk checkbox dan teks tugas
    const taskContent = document.createElement("div");
    taskContent.className = "task-content";

    // Membuat checkbox untuk menandai tugas selesai
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-checkbox";
    checkbox.checked = Boolean(taskObj.completed);

    // Membuat pembungkus teks tugas dan tanggal/waktu pembuatan
    const taskTextGroup = document.createElement("div");
    taskTextGroup.className = "task-text-group";

    // Membuat elemen <span> untuk teks tugas agar aman menggunakan textContent
    const taskSpan = document.createElement("span");
    taskSpan.className = "task-text";
    taskSpan.textContent = taskObj.text;

    // Membuat elemen <small> untuk menampilkan tanggal dan waktu di bawah teks tugas
    const timeMeta = document.createElement("small");
    timeMeta.className = "task-timestamp";
    timeMeta.textContent = taskObj.createdAt;

    // Mengubah status selesai saat checkbox dicentang atau batal dicentang
    checkbox.addEventListener("change", function () {
        taskObj.completed = checkbox.checked;
        listItem.classList.toggle("completed", checkbox.checked);
        saveTasksToStorage();
    });

    // Membuat tombol Hapus untuk setiap tugas
    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.textContent = "Hapus";
    deleteBtn.className = "delete-btn";

    // Menghapus tugas dari tampilan HTML dan dari array `tasks` + LocalStorage
    deleteBtn.addEventListener("click", function () {
        const taskIndex = tasks.indexOf(taskObj);
        if (taskIndex !== -1) {
            tasks.splice(taskIndex, 1);
            saveTasksToStorage();
        }

        taskList.removeChild(listItem);
    });

    // Menyusun teks tugas dan timestamp ke dalam taskTextGroup
    taskTextGroup.appendChild(taskSpan);
    taskTextGroup.appendChild(timeMeta);

    // Menyusun checkbox dan kelompok teks ke dalam taskContent, lalu ke listItem
    taskContent.appendChild(checkbox);
    taskContent.appendChild(taskTextGroup);
    listItem.appendChild(taskContent);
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

    // Membuat objek tugas baru beserta tanggal dan waktu pembuatan
    const newTask = {
        text: taskText,
        completed: false,
        createdAt: formatCreatedAt()
    };

    // Tambahkan tugas baru ke array `tasks` dan simpan ke LocalStorage
    tasks.push(newTask);
    saveTasksToStorage();

    // Tampilkan item tugas baru ke halaman
    renderTaskItem(newTask);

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
