import './style.css'

let orders = JSON.parse(localStorage.getItem('orders') || '[]');

document.querySelector('#app').innerHTML = `
<div class="container">
  <h1>School Laundry Tracker</h1>

  <div class="card">
    <h2>Add Laundry Order</h2>

    <input id="student" placeholder="Student Name">
    <input id="className" placeholder="Class">
    <input id="items" placeholder="Laundry Items">

    <button id="addBtn">Add Order</button>
  </div>

  <div class="card">
    <h2>Orders</h2>

    <div id="orders"></div>
  </div>
</div>
`;

function saveOrders() {
  localStorage.setItem('orders', JSON.stringify(orders));
}

function renderOrders() {
  const container = document.getElementById('orders');

  if (!container) return;

  container.innerHTML = '';

  orders.forEach((order, index) => {
    const div = document.createElement('div');

    div.className = 'order';

    div.innerHTML = `
      <strong>${order.student}</strong><br>
      Class: ${order.className}<br>
      Items: ${order.items}<br>

      <div class="status">${order.status}</div><br><br>

      <select data-index="${index}">
        <option ${order.status === 'Received' ? 'selected' : ''}>Received</option>
        <option ${order.status === 'Washing' ? 'selected' : ''}>Washing</option>
        <option ${order.status === 'Drying' ? 'selected' : ''}>Drying</option>
        <option ${order.status === 'Ready' ? 'selected' : ''}>Ready</option>
        <option ${order.status === 'Collected' ? 'selected' : ''}>Collected</option>
      </select>
    `;

    container.appendChild(div);
  });

  document.querySelectorAll('select').forEach((select) => {
    select.addEventListener('change', (e) => {
      const target = e.target;
      const index = target.dataset.index;

      orders[index].status = target.value;

      saveOrders();
      renderOrders();
    });
  });
}

document.getElementById('addBtn')?.addEventListener('click', () => {
  const student = document.getElementById('student').value;
  const className = document.getElementById('className').value;
  const items = document.getElementById('items').value;

  if (!student || !items) {
    alert('Please fill in required fields');
    return;
  }

  orders.unshift({
    student,
    className,
    items,
    status: 'Received'
  });

  saveOrders();
  renderOrders();

  document.getElementById('student').value = '';
  document.getElementById('className').value = '';
  document.getElementById('items').value = '';
});

renderOrders();