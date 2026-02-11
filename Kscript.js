const TotalPayment = document.getElementById("totalPayment");
const savedPayment = localStorage.getItem("totalPayment");

const input = document.getElementById("totalPayment");
input.value = "";

const ratingInputs = document.querySelectorAll(
  'input[type="radio"][name="satisfaction"]',
);

if (savedPayment !== null) {
  TotalPayment.textContent = "Total: $" + savedPayment;
}

ratingInputs.forEach((radio) => {
  radio.addEventListener("change", (e) => {
    const selectedValue = e.target.value;

    // read history
    let history;
    try {
      history = JSON.parse(localStorage.getItem("paymentHistory")) || [];
    } catch {
      history = [];
    }

    // add rating to json
    if (history.length > 0) {
      history[history.length - 1].satisfaction = selectedValue;
      localStorage.setItem("paymentHistory", JSON.stringify(history));
    }
  });
});

document.getElementById("downloadJson").addEventListener("click", () => {
  const raw = localStorage.getItem("paymentHistory") || "[]";
  const blob = new Blob([raw], { type: "application/json" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "paymentHistory.json";
  a.click();

  URL.revokeObjectURL(url);
});
