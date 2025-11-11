const container = document.getElementById('container');

fetch('https://rickandmortyapi.com/api/character')
  .then(response => response.json())
  .then(data => {
    data.results.forEach(personagem => {
      const card = document.createElement('div');
      card.classList.add('card');

      const img = document.createElement('img');
      img.src = personagem.image;

      const nome = document.createElement('h2');
      nome.textContent = personagem.name;

      const status = document.createElement('p');
      status.textContent = `Status: ${personagem.status}`;

      card.appendChild(img);
      card.appendChild(nome);
      card.appendChild(status);
      container.appendChild(card);
    });
  })
  .catch(error => console.error('Erro ao carregar API:', error));
