const form = document.getElementById('form');
const container = document.getElementById('container');
const searchInput = document.getElementById('search');

const loadItems = async () => {
  const res = await fetch('/api/items');
  const data = await res.json();
  displayItems(data);
};


const displayItems = (items) => {
  container.innerHTML = '';

  if (items.length === 0) {
    container.innerHTML = '<p>No items found</p>';
    return;
  }

  items.forEach(item => {
    const div = document.createElement('div');
    div.className = 'item';

    div.innerHTML = `
      <h3>${item.name}</h3>
      <p><b>Location:</b> ${item.location}</p>
      <p><b>Email:</b> ${item.email}</p>
      ${item.image ? `<img src="${item.image}" width="120"/>` : ''}
    `;

    container.appendChild(div);
  });
};


form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const item = {
    name: document.getElementById('name').value,
    location: document.getElementById('location').value,
    email: document.getElementById('email').value,
    image: document.getElementById('image').value
  };

  const res = await fetch('/api/items', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(item)
  });

  const data = await res.json();

  if (res.ok) {
    form.reset();
    loadItems();
  } else {
    alert(data.message || 'Error');
  }
});



let timeout;

searchInput.addEventListener('input', () => {
  clearTimeout(timeout);

  timeout = setTimeout(async () => {
    const query = searchInput.value;

    if (!query) {
      loadItems();
      return;
    }

    const res = await fetch(`/api/items/search?name=${query}`);
    const data = await res.json();

    displayItems(data);
  }, 400); 
});



loadItems();