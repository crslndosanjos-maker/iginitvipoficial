
const uploadBtn = document.getElementById('uploadBtn');
const fileInput = document.getElementById('fileInput');
const message = document.getElementById('message');
const linkContainer = document.getElementById('linkContainer');
const fileLink = document.getElementById('fileLink');
const copyBtn = document.getElementById('copyBtn');

uploadBtn.addEventListener('click', () => {
    const file = fileInput.files[0];
    if (!file) {
        message.textContent = "Escolha um arquivo primeiro!";
        return;
    }

    // Simulação de upload
    message.textContent = "Enviando...";
    setTimeout(() => {
        const fakeLink = `https://meusite.com/download/${file.name}`;
        fileLink.value = fakeLink;
        linkContainer.style.display = "block";
        message.textContent = "Arquivo enviado com sucesso!";
    }, 1000);
});

copyBtn.addEventListener('click', () => {
    fileLink.select();
    document.execCommand('copy');
    message.textContent = "Link copiado!";
});
