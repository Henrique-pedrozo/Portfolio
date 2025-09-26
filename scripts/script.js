document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const themeIcon = themeToggle.querySelector('i');

    // Função para aplicar o tema e o ícone corretos
    const applyTheme = (theme) => {
        if (theme === 'dark') {
            body.classList.add('dark-mode');
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        } else {
            body.classList.remove('dark-mode');
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        }
    };

    // Verifica se o usuário já tem uma preferência salva no navegador
    const savedTheme = localStorage.getItem('theme') || 'light';
    applyTheme(savedTheme);

    // Adiciona o evento de clique ao botão
    themeToggle.addEventListener('click', (e) => {
        e.preventDefault(); // Impede que a página recarregue
        
        // Verifica qual é o tema atual e define o novo tema
        const isDarkMode = body.classList.contains('dark-mode');
        const newTheme = isDarkMode ? 'light' : 'dark';

        // Aplica o novo tema
        applyTheme(newTheme);
        
        // Salva a preferência do usuário para a próxima visita
        localStorage.setItem('theme', newTheme);
    });
});