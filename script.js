let total = 0;
let currentTipPercent = 0;

const totalDisplay = document.querySelector('.total-amount');
const receiptList = document.querySelector('.receipt-list');
const tipDisplay = document.querySelector('.tip-amount');
const buttons = document.querySelectorAll('.menu-cell');
const payTotalDisplay = document.getElementById('totalPayment');

function updateTip() {
    tipButtons.forEach(btn => {
        const percentage = parseFloat(btn.getAttribute('data-tip'));
        const tipValue = total * percentage;
        btn.querySelector('.tip-value').textContent = '$' + tipValue.toFixed(2);
    });
}

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const price = parseFloat(button.getAttribute('data-price'));
        const name = button.textContent.split('$')[0].trim();
        total += price;
        totalDisplay.textContent = '$' + total.toFixed(2);
        updateTip();

        const li = document.createElement('li');
        li.innerHTML = `<span>${name}</span><span class="receipt-right"><span>$${price.toFixed(2)}</span><button class="remove-btn" data-price="${price}">X</button></span>`;
        receiptList.appendChild(li);

        li.querySelector('.remove-btn').addEventListener('click', () => {
            const removePrice = parseFloat(li.querySelector('.remove-btn').getAttribute('data-price'));
            total -= removePrice;
            totalDisplay.textContent = '$' + total.toFixed(2);
            updateTip();
            li.remove();
        });
    });
});

const tipButtons = document.querySelectorAll('.tip-btn');
let tipApplied = false;

tipButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        if (tipApplied) return;
        tipApplied = true;

        const percentage = parseFloat(btn.getAttribute('data-tip'));
        const tipValue = total * percentage;

        total += tipValue;
        totalDisplay.textContent = '$' + total.toFixed(2);

        const li = document.createElement('li');
        li.innerHTML = `<span>Tip (${btn.textContent.split('$')[0].trim()})</span><span class="receipt-right"><span>$${tipValue.toFixed(2)}</span></span>`;
        receiptList.appendChild(li);

        tipButtons.forEach(b => {
            b.disabled = true;
            b.style.opacity = '0.5';
        });
        noTipBtn.disabled = true;
        noTipBtn.style.opacity = '0.5';
    });
});

const noTipBtn = document.querySelector('.no-tip-btn');
if (noTipBtn) {
    noTipBtn.addEventListener('click', () => {
        if (tipApplied) return;
        tipApplied = true;

        const li = document.createElement('li');
        li.innerHTML = `<span>No Tip</span><span class="receipt-right"><span>$0.00</span></span>`;
        receiptList.appendChild(li);

        tipButtons.forEach(b => {
            b.disabled = true;
            b.style.opacity = '0.5';
        });
        noTipBtn.disabled = true;
        noTipBtn.style.opacity = '0.5';
    });
}

// Handle navigation to payment page and persist total
const payBtn = document.querySelector('.pay-btn');
if (payBtn) {
    payBtn.addEventListener('click', () => {
        localStorage.setItem('totalAmount', total.toString());
        window.location.href = 'pay.html';
    });
}

// On the payment page, show the stored total, wire up Reset and Download JSON
if (document.body.classList.contains('pay-page')) {
    const storedTotal = localStorage.getItem('totalAmount');
    let paymentTotal = 0;

    if (storedTotal !== null && payTotalDisplay) {
        paymentTotal = parseFloat(storedTotal) || 0;
        payTotalDisplay.textContent = '$' + paymentTotal.toFixed(2);
    }

    const payResetBtn = document.getElementById('payReset');
    if (payResetBtn) {
        payResetBtn.addEventListener('click', () => {
            localStorage.removeItem('totalAmount');
            window.location.href = 'index.html';
        });
    }

    const downloadBtn = document.getElementById('downloadJson');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', () => {
            const selected = document.querySelector('input[name="satisfaction"]:checked');
            const satisfaction = selected ? parseInt(selected.value, 10) : null;

            const payload = {
                totalAmount: paymentTotal,
                satisfaction,
                timestamp: new Date().toISOString(),
            };

            const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'tipping-data.json';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        });
    }
}
