const plans = document.querySelectorAll('input[name="plan"]');
const months = document.getElementById('months');

function updateTotal() {
  const selected = document.querySelector('input[name="plan"]:checked');
  if (!selected) return;

  const price = Number(selected.dataset.price);
  const count = Number(months.value);
  const discount = count === 12 ? price * count * 0.10 : 0;
  const total = price * count - discount;

  document.getElementById('t-plan').textContent =
    selected.dataset.name + ' plan';
  document.getElementById('t-price').textContent =
    'Rs ' + price.toLocaleString();
  document.getElementById('t-disc').textContent =
    'Rs ' + discount.toLocaleString();
  document.getElementById('t-total').textContent =
    'Rs ' + total.toLocaleString();
  document.getElementById('payBtn').textContent =
    'Preview Rs ' + total.toLocaleString();
}

plans.forEach(plan => plan.addEventListener('change', updateTotal));
months.addEventListener('change', updateTotal);
updateTotal();
