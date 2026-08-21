// === 1. LEITURA E APLICAÇÃO IMEDIATA DO TEMA ===
// Lê o estado do LocalStorage de forma direta (retorna true se for igual a 'true')
const isDarkMode = localStorage.getItem('darkMode') === 'true';

// Aplica ou remove a classe utilizando a propriedade condicional do toggle (Evita IF/ELSE)
document.body.classList.toggle('dark-mode', isDarkMode);

// === 2. CONTROLE DO SWITCH (INTERRUPTOR) ===
document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');

    // Cláusula de segurança (Early Return): Se o elemento não existir na página, encerra a execução
    if (!themeToggle) return;

    // Alinha a posição visual do switch com o tema recuperado do banco local
    themeToggle.checked = isDarkMode;

    // Ouve quando o usuário interage com o switch
    themeToggle.addEventListener('change', () => {
        const shouldEnableDark = themeToggle.checked;
        
        // Atualiza a classe no body e salva o estado de forma simplificada
        document.body.classList.toggle('dark-mode', shouldEnableDark);
        localStorage.setItem('darkMode', shouldEnableDark);
    });
});
