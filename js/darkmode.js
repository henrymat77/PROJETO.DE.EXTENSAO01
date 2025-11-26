    // Seleciona elementos
    const body = document.body;
    const toggleButton = document.getElementById('toggleMode');

    // Alterna o tema ao clicar
    toggleButton.addEventListener('click', () => {
      body.classList.toggle('dark-mode');
      body.classList.toggle('light-mode');

      // Atualiza o texto do botão
      if (body.classList.contains('dark-mode')) {
        toggleButton.textContent = '☀️';
      } else {
        toggleButton.textContent = '🌙';
      }
    });