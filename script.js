let items = [];

function addItem() {
    const name = document.getElementById("itemName").value;
    const price = parseFloat(document.getElementById("price").value);
    const qty = parseInt(document.getElementById("qty").value);

    if (!name || isNaN(price) || isNaN(qty)) {
        alert("Fill all fields correctly");
        return;
    }

    const total = price * qty;
    items.push({ name, price, qty, total });

    renderTable();
    calculateTotal();

    document.getElementById("itemName").value = "";
    document.getElementById("price").value = "";
    document.getElementById("qty").value = "";
}

function renderTable() {
    const table = document.getElementById("billItems");
    table.innerHTML = "";

    items.forEach((item, index) => {
        table.innerHTML += `
        <tr>
            <td>${item.name}</td>
            <td>${item.price}</td>
            <td>${item.qty}</td>
            <td>${item.total}</td>
            <td><button onclick="removeItem(${index})">X</button></td>
        </tr>`;
    });
}

function removeItem(index) {
    items.splice(index, 1);
    renderTable();
    calculateTotal();
}

function calculateTotal() {
    let subtotal = items.reduce((sum, item) => sum + item.total, 0);

    const discount = parseFloat(document.getElementById("discount").value) || 0;
    const gst = parseFloat(document.getElementById("gst").value) || 0;

    const discountAmount = subtotal * discount / 100;
    const afterDiscount = subtotal - discountAmount;

    const gstAmount = afterDiscount * gst / 100;
    const finalTotal = afterDiscount + gstAmount;

    document.getElementById("subtotal").innerText = afterDiscount.toFixed(2);
    document.getElementById("gstAmount").innerText = gstAmount.toFixed(2);
    document.getElementById("grandTotal").innerText = finalTotal.toFixed(2);
}

function saveBill() {
    fetch("/save-bill", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            customer: document.getElementById("customerName").value,
            mobile: document.getElementById("customerMobile").value,
            items: items,
            total: document.getElementById("grandTotal").innerText,
            date: new Date()
        })
    })
    .then(res => res.json())
    .then(data => alert(data.message));
}

function printBill() {
    window.print();
}

function downloadPDF() {
    window.print(); // Browser save as PDF option
}