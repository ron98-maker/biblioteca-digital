let livros = [];
let idEdicao = null;

const formulario = document.getElementById('formulario-livro');
const listaLivros = document.getElementById('lista-livros');
const campoBusca = document.getElementById('campo-busca');
const tituloFormulario = document.getElementById('titulo-formulario');
const botaoEnviar = document.getElementById('botao-enviar');
const botaoCancelar = document.getElementById('botao-cancelar');

function gerarId() {
    return Date.now() + Math.random().toString(36).substr(2, 9);
}

function salvarNoArmazenamento() {
    localStorage.setItem('livros', JSON.stringify(livros));
}

function carregarDoArmazenamento() {
    const armazenado = localStorage.getItem('livros');
    if (armazenado) {
        livros = JSON.parse(armazenado);
        renderizarLivros();
    }
}

function adicionarLivro(livro) {
    livros.unshift(livro);
    salvarNoArmazenamento();
    renderizarLivros();
}

function atualizarLivro(id, dadosAtualizados) {
    const indice = livros.findIndex(l => l.id === id);
    if (indice !== -1) {
        livros[indice] = { ...livros[indice], ...dadosAtualizados };
        salvarNoArmazenamento();
        renderizarLivros();
    }
}

function deletarLivro(id) {
    if (confirm('Tem certeza que deseja remover este livro do acervo?')) {
        livros = livros.filter(l => l.id !== id);
        salvarNoArmazenamento();
        renderizarLivros();
    }
}

function editarLivro(id) {
    const livro = livros.find(l => l.id === id);
    if (livro) {
        idEdicao = id;
        document.getElementById('titulo-livro').value = livro.titulo;
        document.getElementById('autor-livro').value = livro.autor;
        document.getElementById('isbn-livro').value = livro.isbn || '';
        document.getElementById('ano-livro').value = livro.ano || '';
        document.getElementById('editora-livro').value = livro.editora || '';
        document.getElementById('paginas-livro').value = livro.paginas || '';
        document.getElementById('genero-livro').value = livro.genero || '';
        document.getElementById('idioma-livro').value = livro.idioma || '';
        document.getElementById('sinopse-livro').value = livro.sinopse || '';
        
        tituloFormulario.textContent = 'Editar Livro';
        botaoEnviar.textContent = 'Salvar Alterações';
        botaoCancelar.style.display = 'block';
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function cancelarEdicao() {
    idEdicao = null;
    formulario.reset();
    tituloFormulario.textContent = 'Cadastrar Novo Livro';
    botaoEnviar.textContent = 'Adicionar Livro';
    botaoCancelar.style.display = 'none';
}

function renderizarLivros(filtro = '') {
    const filtrados = livros.filter(l => 
        l.titulo.toLowerCase().includes(filtro.toLowerCase()) ||
        l.autor.toLowerCase().includes(filtro.toLowerCase()) ||
        (l.genero && l.genero.toLowerCase().includes(filtro.toLowerCase())) ||
        (l.sinopse && l.sinopse.toLowerCase().includes(filtro.toLowerCase()))
    );

    if (filtrados.length === 0) {
        listaLivros.innerHTML = `
            <div class="estado-vazio">
                <p>${filtro ? 'Nenhum livro encontrado com os critérios de busca.' : 'Nenhum livro cadastrado no acervo ainda.'}</p>
            </div>
        `;
        return;
    }

    listaLivros.innerHTML = filtrados.map(livro => `
        <div class="item-livro">
            <div class="cabecalho-livro">
                <div>
                    <div class="titulo-livro">${livro.titulo}</div>
                    <div class="autor-livro">por ${livro.autor}</div>
                </div>
                <div class="acoes-livro">
                    <button class="botao botao-editar" onclick="editarLivro('${livro.id}')">Editar</button>
                    <button class="botao botao-deletar" onclick="deletarLivro('${livro.id}')">Remover</button>
                </div>
            </div>
            
            <div class="detalhes-livro">
                ${livro.isbn ? `<div class="detalhe-livro"><strong>ISBN:</strong> ${livro.isbn}</div>` : ''}
                ${livro.ano ? `<div class="detalhe-livro"><strong>Ano:</strong> ${livro.ano}</div>` : ''}
                ${livro.editora ? `<div class="detalhe-livro"><strong>Editora:</strong> ${livro.editora}</div>` : ''}
                ${livro.paginas ? `<div class="detalhe-livro"><strong>Páginas:</strong> ${livro.paginas}</div>` : ''}
                ${livro.genero ? `<div class="detalhe-livro"><strong>Gênero:</strong> ${livro.genero}</div>` : ''}
                ${livro.idioma ? `<div class="detalhe-livro"><strong>Idioma:</strong> ${livro.idioma}</div>` : ''}
            </div>
            
            ${livro.sinopse ? `<div class="sinopse-livro">${livro.sinopse}</div>` : ''}
        </div>
    `).join('');
}

formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    
    const dadosLivro = {
        titulo: document.getElementById('titulo-livro').value,
        autor: document.getElementById('autor-livro').value,
        isbn: document.getElementById('isbn-livro').value,
        ano: document.getElementById('ano-livro').value,
        editora: document.getElementById('editora-livro').value,
        paginas: document.getElementById('paginas-livro').value,
        genero: document.getElementById('genero-livro').value,
        idioma: document.getElementById('idioma-livro').value,
        sinopse: document.getElementById('sinopse-livro').value
    };

    if (idEdicao) {
        atualizarLivro(idEdicao, dadosLivro);
        cancelarEdicao();
    } else {
        adicionarLivro({
            id: gerarId(),
            ...dadosLivro
        });
        formulario.reset();
        document.getElementById('idioma-livro').value = 'Português';
    }
});

botaoCancelar.addEventListener('click', cancelarEdicao);

campoBusca.addEventListener('input', (evento) => {
    renderizarLivros(evento.target.value);
});

carregarDoArmazenamento();