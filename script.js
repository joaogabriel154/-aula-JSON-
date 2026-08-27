fetch('https://jsonplaceholder.typicode.com/posts/1')
  .then((response) => response.json())
  .then((json) => console.log(json))
const inputPostagens = document.getElementById('POSTAGENS');
const btnBuscar = document.getElementById('btnbuscar');
const divResposta = document.getElementById('resposta');


btnBuscar.addEventListener('click', async () => {

    const idBruto = inputPostagens.value.trim();
    const id = Number(idBruto);

    
    if (!idBruto || isNaN(id) || id <= 0) {
        divResposta.innerHTML = `
            <h1>RESPOSTA DA API</h1>
            <p style="color: #e74c3c; font-weight: bold;">Por favor, digite um número de ID válido (ex: 1, 2, 10)!</p>
        `;
        return;
    }

    
    divResposta.innerHTML = `
        <h1>RESPOSTA DA API</h1>
        <p style="color: #3498db;">Buscando postagem ${id}...</p>
    `;

    try {
        
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);

        
        if (!response.ok) {
            throw new Error('Postagem não encontrada na API.');
        }

        const data = await response.json();

        
        divResposta.innerHTML = `
            <h1>RESPOSTA DA API</h1>
            <h3>${data.title}</h3>
            <p>${data.body}</p>
            <small>User ID: ${data.userId} | Post ID: ${data.id}</small>
        `;

    } catch (error) {
    
        divResposta.innerHTML = `
            <h1>RESPOSTA DA API</h1>
            <p style="color: #e74c3c; font-weight: bold;">Erro: A postagem com ID ${id} não existe na API (Use números de 1 a 100).</p>
        `;
        console.error("Detalhes do erro:", error);
    }
});