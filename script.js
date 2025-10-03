// Menu Mobile
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });
    
    // Fechar menu ao clicar em um link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });
    
    // Form Submission para WhatsApp
    const cotacaoForm = document.getElementById('cotacaoForm');
    const loading = document.createElement('div');
    loading.className = 'loading';
    loading.innerHTML = '<div class="loading-spinner"></div><p>Enviando para WhatsApp...</p>';
    cotacaoForm.appendChild(loading);
    
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.innerHTML = '✅ Dados enviados com sucesso! Redirecionando para WhatsApp...';
    cotacaoForm.appendChild(successMessage);
    
    cotacaoForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Coletar dados do formulário
        const nome = document.getElementById('nome').value;
        const telefone = document.getElementById('telefone').value;
        const email = document.getElementById('email').value;
        const veiculo = document.getElementById('veiculo').value;
        const mensagem = document.getElementById('mensagem').value;
        
        // Validar telefone
        if (!validarTelefone(telefone)) {
            alert('Por favor, insira um número de telefone válido (com DDD)');
            return;
        }
        
        // Mostrar loading
        loading.style.display = 'block';
        successMessage.style.display = 'none';
        
        // Simular processamento
        setTimeout(() => {
            // Criar mensagem para WhatsApp
            const texto = criarMensagemWhatsApp(nome, telefone, email, veiculo, mensagem);
            
            // Codificar mensagem para URL
            const textoCodificado = encodeURIComponent(texto);
            
            // Número do WhatsApp (substitua pelo número real)
            const numeroWhatsApp = '5588981207505'; // Exemplo: (11) 99999-9999
            
            // Criar URL do WhatsApp
            const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${textoCodificado}`;
            
            // Mostrar mensagem de sucesso
            loading.style.display = 'none';
            successMessage.style.display = 'block';
            
            // Redirecionar para WhatsApp após breve delay
            setTimeout(() => {
                window.open(urlWhatsApp, '_blank');
                
                // Limpar formulário
                cotacaoForm.reset();
                
                // Esconder mensagem de sucesso
                setTimeout(() => {
                    successMessage.style.display = 'none';
                }, 3000);
                
            }, 1500);
            
        }, 2000);
    });
    
    // Função para validar telefone
    function validarTelefone(telefone) {
        // Remove caracteres não numéricos
        const numeroLimpo = telefone.replace(/\D/g, '');
        // Verifica se tem entre 10 e 11 dígitos (com DDD)
        return numeroLimpo.length >= 10 && numeroLimpo.length <= 11;
    }
    
    // Função para criar mensagem do WhatsApp
    function criarMensagemWhatsApp(nome, telefone, email, veiculo, mensagem) {
        let texto = `🚗 *COTAÇÃO DE SEGURO VEICULAR* 🚗\n\n`;
        texto += `Olá! Gostaria de solicitar uma cotação para proteção veicular.\n\n`;
        texto += `*DADOS DO CLIENTE:*\n`;
        texto += `📋 Nome: ${nome}\n`;
        texto += `📞 Telefone: ${telefone}\n`;
        texto += `📧 E-mail: ${email}\n`;
        texto += `🚙 Veículo: ${veiculo}\n\n`;
        
        if (mensagem.trim() !== '') {
            texto += `*MENSAGEM ADICIONAL:*\n${mensagem}\n\n`;
        }
        
        texto += `Por favor, entre em contato com os valores e condições. Obrigado!`;
        
        return texto;
    }
    
    // Header scroll effect
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 100) {
            header.style.backgroundColor = 'rgba(44, 62, 80, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.backgroundColor = 'var(--primary)';
            header.style.backdropFilter = 'none';
        }
    });
    
    // Smooth scrolling para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Atualizar botão flutuante do WhatsApp com número
    const whatsappFloat = document.querySelector('.whatsapp-float');
    const numeroWhatsAppFloat = '5588981207505'; // Mesmo número do formulário
    const mensagemFloat = 'Olá! Gostaria de saber mais sobre a proteção veicular.';
    const mensagemCodificada = encodeURIComponent(mensagemFloat);
    whatsappFloat.href = `https://wa.me/${numeroWhatsAppFloat}?text=${mensagemCodificada}`;
});