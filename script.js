  document.addEventListener('DOMContentLoaded', function() {
      // Inicializar AOS
      AOS.init({
        duration: 800,
        once: true
      });
      
      // Modo escuro
      const toggle = document.getElementById('toggle-darkmode');
      const currentTheme = localStorage.getItem('theme');
      
      if (currentTheme === 'dark') {
        document.body.classList.add('dark-mode');
        toggle.checked = true;
      }
      
      toggle.addEventListener('change', function() {
        if (this.checked) {
          document.body.classList.add('dark-mode');
          localStorage.setItem('theme', 'dark');
        } else {
          document.body.classList.remove('dark-mode');
          localStorage.setItem('theme', 'light');
        }
      });
      
      // Navegação por abas
      const tabs = document.querySelectorAll('.nav-tab');
      const tabContents = document.querySelectorAll('.tab-content');
      
      tabs.forEach(tab => {
        tab.addEventListener('click', () => {
          const target = tab.getAttribute('data-tab');
          
          // Remover classe active de todas as abas e conteúdos
          tabs.forEach(t => t.classList.remove('active'));
          tabContents.forEach(tc => tc.classList.remove('active'));
          
          // Adicionar classe active à aba e conteúdo clicados
          tab.classList.add('active');
          document.getElementById(target).classList.add('active');
        });
      });
      
      // Formulário de contato
      const contactForm = document.getElementById('contact-form');
      if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
          e.preventDefault();
          alert('Obrigado pela mensagem! Entrarei em contato em breve.');
          this.reset();
        });
      }
    });