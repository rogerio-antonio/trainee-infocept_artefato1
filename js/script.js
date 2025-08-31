/**
 * SCRIPT.JS - JavaScript para Página de Apresentação Pessoal
 * Funcionalidades interativas e dinâmicas
 */

// Aguarda o carregamento completo do DOM
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 JavaScript carregado com sucesso!');
    
    // Inicializar todas as funcionalidades
    inicializarInteracoes();
    definirDataAtualizacao();
    configurarFormulario();
    adicionarEfeitosVisuais();
    
    console.log('✅ Todas as funcionalidades inicializadas');
});

/**
 * Configura todas as interações da página
 */
function inicializarInteracoes() {
    // Botão "Mostrar mais informações"
    const btnMostrarMais = document.getElementById('btnMostrarMais');
    const infoAdicional = document.getElementById('infoAdicional');
    
    if (btnMostrarMais && infoAdicional) {
        btnMostrarMais.addEventListener('click', function() {
            toggleInformacoes(btnMostrarMais, infoAdicional);
        });
    }
    
    // Clique na foto de perfil - REMOVIDO
    // const fotoPerfil = document.getElementById('fotoPerfil');
    // if (fotoPerfil) {
    //     fotoPerfil.addEventListener('click', function() {
    //         trocarFotoPerfil();
    //     });
    // }
    
    // Clique no nome para editar
    const nomeUsuario = document.getElementById('nomeUsuario');
    if (nomeUsuario) {
        nomeUsuario.addEventListener('dblclick', function() {
            editarNome(nomeUsuario);
        });
    }
}

/**
 * Alterna a exibição das informações adicionais
 */
function toggleInformacoes(botao, elemento) {
    const isOculto = elemento.classList.contains('oculto');
    
    if (isOculto) {
        // Mostrar informações
        elemento.classList.remove('oculto');
        elemento.classList.add('mostrar');
        botao.textContent = 'Ocultar informações';
        botao.style.background = 'linear-gradient(135deg, #dc3545, #c82333)';
        
        console.log('📖 Informações adicionais exibidas');
    } else {
        // Ocultar informações
        elemento.classList.add('oculto');
        elemento.classList.remove('mostrar');
        botao.textContent = 'Mostrar mais informações';
        botao.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
        
        console.log('📚 Informações adicionais ocultadas');
    }
}

/**
 * Troca a foto de perfil ao clicar - FUNÇÃO REMOVIDA
 */
// function trocarFotoPerfil() {
//     const fotoPerfil = document.getElementById('fotoPerfil');
//     const fotos = [
//         'https://via.placeholder.com/200x200/007bff/ffffff?text=FOTO',
//         'https://via.placeholder.com/200x200/28a745/ffffff?text=DEV',
//         'https://via.placeholder.com/200x200/dc3545/ffffff?text=CODE',
//         'https://via.placeholder.com/200x200/ffc107/000000?text=JS'
//     ];
//     
//     // Obter índice atual ou começar do 0
//     let indiceAtual = parseInt(fotoPerfil.dataset.indice || '0');
//     indiceAtual = (indiceAtual + 1) % fotos.length;
//     
//     // Atualizar foto e índice
//     fotoPerfil.src = fotos[indiceAtual];
//     fotoPerfil.dataset.indice = indiceAtual;
//     
//     // Efeito visual
//     fotoPerfil.style.transform = 'scale(0.9)';
//     setTimeout(() => {
//         fotoPerfil.style.transform = 'scale(1)';
//     }, 150);
//     
//     console.log(`📸 Foto alterada para índice: ${indiceAtual}`);
// }

/**
 * Permite editar o nome ao dar duplo clique
 */
function editarNome(elemento) {
    const nomeAtual = elemento.textContent;
    const input = document.createElement('input');
    
    // Configurar input
    input.type = 'text';
    input.value = nomeAtual;
    input.style.fontSize = '2.5em';
    input.style.color = '#667eea';
    input.style.border = '2px solid #667eea';
    input.style.borderRadius = '5px';
    input.style.padding = '5px';
    input.style.textAlign = 'center';
    input.style.background = 'transparent';
    
    // Substituir temporariamente
    elemento.style.display = 'none';
    elemento.parentNode.insertBefore(input, elemento);
    input.focus();
    input.select();
    
    // Função para salvar
    function salvarNome() {
        const novoNome = input.value.trim() || nomeAtual;
        elemento.textContent = novoNome;
        elemento.style.display = 'block';
        input.remove();
        
        console.log(`✏️ Nome alterado para: ${novoNome}`);
        
        // Mostrar confirmação
        mostrarNotificacao('Nome atualizado com sucesso!', 'sucesso');
    }
    
    // Eventos para salvar
    input.addEventListener('blur', salvarNome);
    input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            salvarNome();
        }
    });
}

/**
 * Define a data de última atualização
 */
function definirDataAtualizacao() {
    const dataElemento = document.getElementById('dataAtualizacao');
    if (dataElemento) {
        const agora = new Date();
        const dataFormatada = agora.toLocaleDateString('pt-BR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        
        dataElemento.textContent = dataFormatada;
        console.log(`📅 Data de atualização definida: ${dataFormatada}`);
    }
}

/**
 * Configura o formulário de contato
 */
function configurarFormulario() {
    const formulario = document.getElementById('formContato');
    const mensagemConfirmacao = document.getElementById('mensagemConfirmacao');
    
    if (formulario) {
        formulario.addEventListener('submit', function(e) {
            e.preventDefault(); // Impede envio real
            
            // Simular processamento
            const btnEnviar = formulario.querySelector('.btn-enviar');
            const textoOriginal = btnEnviar.textContent;
            
            // Feedback visual
            btnEnviar.textContent = 'Enviando...';
            btnEnviar.disabled = true;
            btnEnviar.style.background = '#6c757d';
            
            setTimeout(() => {
                // Simular sucesso
                btnEnviar.textContent = 'Enviado! ✓';
                btnEnviar.style.background = '#28a745';
                
                // Mostrar mensagem de confirmação
                if (mensagemConfirmacao) {
                    mensagemConfirmacao.classList.remove('oculto');
                    mensagemConfirmacao.classList.add('mostrar');
                }
                
                // Limpar formulário
                formulario.reset();
                
                // Restaurar botão após 3 segundos
                setTimeout(() => {
                    btnEnviar.textContent = textoOriginal;
                    btnEnviar.disabled = false;
                    btnEnviar.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
                }, 3000);
                
                console.log('📧 Formulário enviado com sucesso (simulado)');
                
                // Coletar dados (para demonstração)
                const dados = new FormData(formulario);
                const dadosObj = {};
                for (let [chave, valor] of dados.entries()) {
                    dadosObj[chave] = valor;
                }
                console.log('📋 Dados do formulário:', dadosObj);
                
            }, 2000); // 2 segundos de delay
        });
    }
}

/**
 * Adiciona efeitos visuais diversos
 */
function adicionarEfeitosVisuais() {
    // Efeito parallax suave no scroll
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const header = document.querySelector('header');
        
        if (header) {
            header.style.transform = `translateY(${scrolled * 0.1}px)`;
        }
    });
    
    // Animação nos links ao passar o mouse
    const links = document.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(5px)';
            this.style.transition = 'transform 0.2s ease';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });
    
    // Contador de cliques na página
    let contadorCliques = 0;
    document.addEventListener('click', function() {
        contadorCliques++;
        if (contadorCliques % 10 === 0) {
            mostrarNotificacao(`🎉 ${contadorCliques} cliques na página!`, 'info');
        }
    });
    
    console.log('✨ Efeitos visuais configurados');
}

/**
 * Mostra notificações temporárias
 */
function mostrarNotificacao(mensagem, tipo = 'info') {
    const notificacao = document.createElement('div');
    notificacao.textContent = mensagem;
    notificacao.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 600;
        z-index: 1000;
        animation: slideInRight 0.3s ease-out;
        max-width: 300px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    `;
    
    // Cores por tipo
    const cores = {
        'sucesso': '#28a745',
        'info': '#17a2b8',
        'aviso': '#ffc107',
        'erro': '#dc3545'
    };
    
    notificacao.style.background = cores[tipo] || cores['info'];
    
    // Adicionar à página
    document.body.appendChild(notificacao);
    
    // Remover após 3 segundos
    setTimeout(() => {
        notificacao.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => {
            notificacao.remove();
        }, 300);
    }, 3000);
    
    console.log(`🔔 Notificação exibida: ${mensagem}`);
}

/**
 * Utilitário para debug - mostra informações do navegador
 */
function mostrarInfoNavegador() {
    const info = {
        userAgent: navigator.userAgent,
        idioma: navigator.language,
        plataforma: navigator.platform,
        larguraTela: window.innerWidth,
        alturaTela: window.innerHeight,
        url: window.location.href
    };
    
    console.table(info);
    return info;
}

// Disponibilizar função globalmente para teste
window.mostrarInfoNavegador = mostrarInfoNavegador;

// Adicionar animações CSS dinamicamente
const estilosAnimacao = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;

// Inserir estilos no documento
const styleSheet = document.createElement('style');
styleSheet.textContent = estilosAnimacao;
document.head.appendChild(styleSheet);

// Log final de carregamento
console.log('🎯 Script.js totalmente carregado e configurado!');
console.log('💡 Digite mostrarInfoNavegador() no console para ver informações do navegador');