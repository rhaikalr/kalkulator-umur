const input = document.getElementById("dob");
const btnHitung = document.getElementById("btnHitung");
const btnReset = document.getElementById("btnReset");
const hasil = document.getElementById("hasil");
const error = document.getElementById("error");

const tahunEl = document.getElementById("tahun");
const bulanEl = document.getElementById("bulan");
const hariEl = document.getElementById("hari");

function parseDate(str) {
  const parts = str.trim().split("/");
  if (parts.length !== 3) return null;
  let [d, m, y] = parts.map(p => parseInt(p, 10));
  if (isNaN(d) || isNaN(m) || isNaN(y)) return null;
  return { d, m, y };
}

function validDate(d, m, y) {
  const date = new Date(y, m - 1, d);
  return (
    date.getFullYear() === y &&
    date.getMonth() === m - 1 &&
    date.getDate() === d
  );
}

function hitungUmur() {
  error.style.display = "none";
  hasil.classList.remove("show");

  const parsed = parseDate(input.value);
  if (!parsed) {
    error.textContent = "Format salah! Gunakan format dd/mm/yyyy.";
    error.style.display = "block";
    return;
  }

  const { d, m, y } = parsed;
  if (!validDate(d, m, y)) {
    error.textContent = "Tanggal lahir tidak valid.";
    error.style.display = "block";
    return;
  }

  const today = new Date();
  const birth = new Date(y, m - 1, d);
  if (birth > today) {
    error.textContent = "Tanggal lahir belum terjadi 😅";
    error.style.display = "block";
    return;
  }

  let years = today.getFullYear() - y;
  let months = today.getMonth() - (m - 1);
  let days = today.getDate() - d;

  if (days < 0) {
    months--;
    const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    days += prevMonth.getDate();
  }
  if (months < 0) {
    years--;
    months += 12;
  }

  tahunEl.textContent = years;
  bulanEl.textContent = months;
  hariEl.textContent = days;

  setTimeout(() => hasil.classList.add("show"), 50);
}

function resetForm() {
  input.value = "";
  error.style.display = "none";
  hasil.classList.remove("show");
  tahunEl.textContent = "";
  bulanEl.textContent = "";
  hariEl.textContent = "";
  input.focus();
}

btnHitung.addEventListener("click", hitungUmur);
btnReset.addEventListener("click", resetForm);
input.addEventListener("keydown", e => {
  if (e.key === "Enter") hitungUmur();
});
