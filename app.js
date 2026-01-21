const API_URL = "http://localhost:5000/complaints";

function toggleDetails() {
  const value = document.querySelector('input[name="anon"]:checked').value;
  const box = document.getElementById("personalDetails");
  if (box) box.classList.toggle("hidden", value === "true");
}

async function submitComplaint() {
  try {
    const data = {
      workplace: document.getElementById("workplace").value,
      location: document.getElementById("location").value,
      date: document.getElementById("date").value,
      description: document.getElementById("complaint").value,
      anonymous: document.querySelector('input[name="anon"]:checked').value,
      name: document.getElementById("name")?.value || "Anonymous",
      phone: document.getElementById("phone")?.value || "",
      status: "Pending"
    };

    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    alert("Complaint submitted successfully!");
  } catch {
    alert("Error submitting complaint");
  }
}

async function loadComplaints() {
  const tbody = document.getElementById("complaints");
  if (!tbody) return;

  const filter = document.getElementById("filter")?.value || "all";

  try {
    const res = await fetch(API_URL);
    let data = await res.json();

    if (filter !== "all") {
      data = data.filter(c => c.anonymous === filter);
    }

    if (data.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6">No records found</td></tr>`;
      return;
    }

    tbody.innerHTML = data.map(c => `
      <tr>
        <td>${c.name || "Anonymous"}</td>
        <td>${c.phone || "-"}</td>
        <td>${c.workplace}</td>
        <td>${c.date}</td>
        <td>
          <select onchange="updateStatus(${c.id}, this.value)"
            class="text-black bg-white p-1 rounded border">
            <option ${c.status === "Pending" ? "selected" : ""}>Pending</option>
            <option ${c.status === "Completed" ? "selected" : ""}>Completed</option>
          </select>
        </td>
        <td>
          <button onclick="deleteComplaint(${c.id})"
            class="border-2 border-red-600 text-red-600 px-3 py-1 rounded hover:bg-red-600 hover:text-white transition">
            Delete
          </button>
        </td>
      </tr>
    `).join("");

  } catch {
    alert("Error loading complaints");
  }
}
