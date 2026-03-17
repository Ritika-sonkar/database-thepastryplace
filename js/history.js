const HISTORY_CLEAR_TIME_KEY = "historyClearedAtTime";

// ===============================
// PAGE LOAD
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  fetchHistory();
});

// ===============================
// FETCH HISTORY
// ===============================
function fetchHistory() {
  fetch(
    "https://script.google.com/macros/s/AKfycbxkLcEk02rgp5rMzRDer8oP3AdGUpXXyW4A2UBjKOgUXdDfOUo3cRzLcN-2BcxHndh2/exec?location=" +
      localStorage.getItem("location")
  )
    .then(res => res.json())
    .then(data => showHistory(data))
    .catch(err => console.error(err));
}

// ===============================
// SHOW HISTORY (FILTERED)
// ===============================
function showHistory(data) {
  const tbody = document.querySelector("#historyTable tbody");
  tbody.innerHTML = "";

  const clearedAt = Number(localStorage.getItem(HISTORY_CLEAR_TIME_KEY)) || 0;

  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    const rowTime = new Date(row[0]).getTime();

    // ❌ Skip OLD history
    if (rowTime <= clearedAt) continue;

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${new Date(row[0]).toLocaleString()}</td>
      <td>${row[1]}</td>
      <td>${row[2]}</td>
      <td>${row[3]}</td>
      <td>₹${row[8]}</td>
    `;

    tbody.appendChild(tr);
  }
}

// ===============================
// CLEAR HISTORY (DEVICE ONLY)
// ===============================
function clearHistory() {
  const sure = confirm(
    "This will remove ALL PAST history from THIS DEVICE.\nNew orders will still appear.\n\nContinue?"
  );

  if (!sure) return;

  // ⏱️ Remember clear time
  localStorage.setItem(HISTORY_CLEAR_TIME_KEY, Date.now());

  // 🧹 Clear table immediately
  const tbody = document.querySelector("#historyTable tbody");
  tbody.innerHTML = "";
}