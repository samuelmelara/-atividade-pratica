function showSection(sectionId) {
    // Seleciona todas as seções de conteúdo
    const sections = document.querySelectorAll('.content-section');
    
    // Remove a classe 'active' de todas as seções
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // Adiciona a classe 'active' apenas na seção clicada
    const activeSection = document.getElementById(sectionId);
    if (activeSection) {
        activeSection.classList.add('active');
    }
}

// Inicia na seção 'Sobre' por padrão ao carregar
window.onload = () => {
    showSection('sobre');
};