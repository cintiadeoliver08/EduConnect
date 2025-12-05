async function criarUsuario() {
  const nome = document.getElementById('nome').value;
  const email = document.getElementById('email').value;
  const senha = document.getElementById('senha').value;
  const perfil = document.getElementById('perfil').value;

  const resp = await fetch('http://localhost:3000/usuarios', {
    method: 'POST',
    headers: { 'Content-Type':'application/json' },
    body: JSON.stringify({ nome, email, senha, perfil })
  });

  const data = await resp.json();
  alert('Usuário criado: ' + JSON.stringify(data));
}

async function listarUsuarios() {
  const resp = await fetch('http://localhost:3000/usuarios');
  const data = await resp.json();
  document.getElementById('lista').textContent = JSON.stringify(data, null, 2);
}
