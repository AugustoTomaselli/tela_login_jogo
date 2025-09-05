document.addEventListener('DOMContentLoaded', () => {
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const loginButton = document.querySelector('.login-button');
    const loginMessage = document.getElementById('loginMessage');

    // Usuário e senha fictícios para teste
    const validUsername = 'jogador1';
    const validPassword = 'senha123';

    loginButton.addEventListener('click', () => {
        const enteredUsername = usernameInput.value;
        const enteredPassword = passwordInput.value;

        if (enteredUsername === validUsername && enteredPassword === validPassword) {
            loginMessage.textContent = 'Acesso concedido! Bem-vindo ao Game Realm!';
            loginMessage.className = 'message success'; // Adiciona classe para cor verde
            // Em um cenário real, você redirecionaria o usuário aqui
            // window.location.href = 'dashboard.html';
        } else {
            loginMessage.textContent = 'Usuário ou senha incorretos. Tente novamente!';
            loginMessage.className = 'message error'; // Adiciona classe para cor vermelha
        }
    });

    // Limpar mensagem ao digitar
    usernameInput.addEventListener('input', () => {
        loginMessage.textContent = '';
        loginMessage.className = 'message';
    });

    passwordInput.addEventListener('input', () => {
        loginMessage.textContent = '';
        loginMessage.className = 'message';
    });
});