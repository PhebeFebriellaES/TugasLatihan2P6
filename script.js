// Ambil elemen-elemen DOM
const form = document.getElementById("itemForm");
const input = document.getElementById("itemInput");
const errorMessage = document.getElementById("errorMessage");
const list = document.getElementById("daftar");

// Tambahkan event listener untuk form submit
form.addEventListener("submit", function(event) {
  event.preventDefault(); // agar halaman tidak reload

  const value = input.value.trim(); // ambil isi input

  if (value === "") {
    // Jika kosong
    errorMessage.textContent = "tidak boleh kosong";
    input.classList.add("invalid");
    input.classList.remove("valid");
    return; // hentikan proses
  }

  // Jika tidak kosong
  errorMessage.textContent = "";
  input.classList.remove("invalid");
  input.classList.add("valid");

  // Buat elemen list baru
  const li = document.createElement("li");
  li.textContent = value;

  // Tambahkan ke daftar
  list.append(li);

  // Kosongkan input
  input.value = "";
});
