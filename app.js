const displayUsers = document.getElementById('displayUsers');
const errorContainer = document.getElementById('errorContainer');
const btnRefresh = document.getElementById('btnRefresh');

async function loadUsers() {
  displayUsers.innerHTML = '';
  errorContainer.textContent = '';
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!response.ok) throw new Error('Failed to fetch users');
    const users = await response.json();
    users.forEach(user => {
      const userDiv = document.createElement('div');
      userDiv.classList.add('user-card');
      userDiv.innerHTML = `
        <h3>${user.name}</h3>
        <p>You can reach <strong>${user.name.split(' ')[0]}</strong> by emailing <a href="mailto:${user.email}" style="color:#c9baff; text-decoration: underline;">${user.email}</a>. Feel free to say hi!</p>
        <p>Currently resides at <span style="color:#a1a1ff;">${user.address.city}</span>, street <em>${user.address.street}</em>, suite <strong>${user.address.suite}</strong>.</p>
      `;
      displayUsers.appendChild(userDiv);
    });
  } catch (err) {
    errorContainer.textContent = 'Could not load users. Please check your network connection.';
  }
}

btnRefresh.onclick = loadUsers;

loadUsers();
