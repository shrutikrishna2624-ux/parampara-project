// Render states dynamically
const states = [
  "Maharashtra","Kerala","Rajasthan","Gujarat","West Bengal",
  "Karnataka","Tamil Nadu","Uttar Pradesh","Punjab","Odisha",
  "Assam","Himachal Pradesh"
];

const stateContainer = document.getElementById("stateCards");
states.forEach(state => {
  const div = document.createElement("div");
  div.className = "state-card";
  div.setAttribute("data-state", state);
  div.innerHTML = `${state} <i class="fa-solid fa-location-dot"></i>`;
  stateContainer.appendChild(div);
});

// Click handlers
document.addEventListener("click", e => {
  if (e.target.classList.contains("details")) {
    alert("View Details clicked!");
  }
  if (e.target.classList.contains("cart")) {
    alert("Added to cart!");
  }
  if (e.target.closest(".state-card")) {
    const state = e.target.closest(".state-card").getAttribute("data-state");
    alert(`You selected ${state}`);
  }
});
