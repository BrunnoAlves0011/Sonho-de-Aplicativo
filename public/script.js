require('dotenv').config();

const lista = document.getElementById('lista');
const modal = document.getElementById('modal');
const detalhes = document.getElementById('detalhes');
const btnAcao = document.getElementById('btnAcao');
const btnCancelar = document.getElementById('btnCancelar');

let idEdicao = null;

async function carregar() {
    const res = await fetch('/api/pacientes');
    const pacientes = await res.json();
    lista.innerHTML = '';

    if (pacientes.length === 0) {
        lista.innerHTML = '<div class="empty-state"><p style="font-size: 18px;">Nenhum paciente cadastrado</p></div>';
        return;
    }

    pacientes.forEach(p => {
        const li = document.createElement('li');
        li.innerHTML = `
            <div class="paciente-info" onclick="visualizar(${p.id})" style="cursor: pointer;">
                <div class="paciente-nome">${p.nome}</div>
                <div class="paciente-detalhes">Doc: ${p.documento} ${p.celular ? '| Tel: ' + p.celular : ''}</div>
            </div>
            <div class="acoes">
                <button class="btn-acao btn-visualizar" onclick="visualizar(${p.id})">Ver</button>
                <button class="btn-acao btn-editar" onclick='prepararEdicao(${JSON.stringify(p)})'>Editar</button>
                <button class="btn-acao btn-excluir" onclick="deletar(${p.id})">Excluir</button>
            </div>
        `;
        lista.appendChild(li);
    });
}

function filtrar() {
    const termo = document.getElementById('inputBusca').value.toLowerCase();
    const itens = lista.getElementsByTagName('li');
    Array.from(itens).forEach(item => {
        const texto = item.innerText.toLowerCase();
        item.style.display = texto.includes(termo) ? 'flex' : 'none';
    });
}

async function cadastrar() {
    const paciente = {
        nome: document.getElementById('nome').value,
        documento: document.getElementById('documento').value,
        cep: document.getElementById('cep').value,
        endereco: document.getElementById('endereco').value,
        numero: document.getElementById('numero').value,
        complemento: document.getElementById('complemento').value,
        bairro: document.getElementById('bairro').value,
        cidade: document.getElementById('cidade').value,
        estado: document.getElementById('estado').value,
        email: document.getElementById('email').value,
        celular: document.getElementById('celular').value,
        telefone: document.getElementById('telefone').value,
        nome_mae: document.getElementById('nome_mae').value,
        estado_civil: document.getElementById('estado_civil').value,
        data_nascimento: document.getElementById('data_nascimento').value,
        observacoes: document.getElementById('observacoes').value
    };

    if (!paciente.nome || !paciente.documento) {
        alert("Nome e Documento são obrigatórios!");
        return;
    }

    const url = idEdicao ? `/api/pacientes/${idEdicao}` : '/api/pacientes';
    const method = idEdicao ? 'PUT' : 'POST';

    const res = await fetch(url, {
        method: method,
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(paciente)
    });

    if (res.ok) {
        alert(idEdicao ? 'Atualizado!' : 'Cadastrado!');
        cancelarEdicao();
        carregar();
    } else {
        const data = await res.json();
        alert(data.message || 'Erro ao processar');
    }
}

function prepararEdicao(p) {
    idEdicao = p.id;
    document.getElementById('nome').value = p.nome;
    document.getElementById('documento').value = p.documento;
    document.getElementById('cep').value = p.cep;
    document.getElementById('endereco').value = p.endereco;
    document.getElementById('numero').value = p.numero;
    document.getElementById('complemento').value = p.complemento || '';
    document.getElementById('bairro').value = p.bairro;
    document.getElementById('cidade').value = p.cidade;
    document.getElementById('estado').value = p.estado;
    document.getElementById('email').value = p.email;
    document.getElementById('celular').value = p.celular;
    document.getElementById('telefone').value = p.telefone;
    document.getElementById('nome_mae').value = p.nome_mae;
    document.getElementById('estado_civil').value = p.estado_civil;
    document.getElementById('data_nascimento').value = p.data_nascimento?.split('T')[0];
    document.getElementById('observacoes').value = p.observacoes || '';

    btnAcao.innerText = "Salvar Alterações";
    btnCancelar.classList.remove('hidden');
    window.scrollTo({top: 0, behavior: 'smooth'});
}

function cancelarEdicao() {
    idEdicao = null;
    document.querySelectorAll('input, select, textarea').forEach(i => i.value = '');
    btnAcao.innerText = "Cadastrar Paciente";
    btnCancelar.classList.add('hidden');
    filtrar();
}

async function visualizar(id) {
    const res = await fetch('/api/pacientes');
    const pacientes = await res.json();
    const p = pacientes.find(x => x.id === id);

    const formatarData = (d) => d ? d.split('T')[0].split('-').reverse().join('/') : 'N/A';

    detalhes.innerHTML = `
        <tr><td>Nome</td><td>${p.nome}</td></tr>
        <tr><td>Documento</td><td>${p.documento}</td></tr>
        <tr><td>Endereço</td><td>${p.endereco}, ${p.numero}</td></tr>
        <tr><td>Complemento</td><td>${p.complemento || '-'}</td></tr>
        <tr><td>Bairro</td><td>${p.bairro}</td></tr>
        <tr><td>Cidade</td><td>${p.cidade} - ${p.estado}</td></tr>
        <tr><td>CEP</td><td>${p.cep}</td></tr>
        <tr><td>Email</td><td>${p.email}</td></tr>
        <tr><td>Celular</td><td>${p.celular}</td></tr>
        <tr><td>Telefone</td><td>${p.telefone || '-'}</td></tr>
        <tr><td>Nome da Mãe</td><td>${p.nome_mae}</td></tr>
        <tr><td>Estado Civil</td><td>${p.estado_civil || '-'}</td></tr>
        <tr><td>Nascimento</td><td>${formatarData(p.data_nascimento)}</td></tr>
        <tr><td>Observações</td><td>${p.observacoes || '-'}</td></tr>
    `;
    modal.classList.remove('hidden');
}

function fecharModal() { 
    modal.classList.add('hidden'); 
}

async function deletar(id) {
    if (!confirm('Deseja realmente excluir este paciente?')) return;
    
    const res = await fetch(`/api/pacientes/${id}`, { method: 'DELETE' });
    
    if (res.ok) {
        alert('Paciente excluído!');
        carregar();
    } else {
        alert('Erro ao excluir paciente');
    }
}

async function buscarCEP() {
    const cep = document.getElementById('cep').value.replace(/\D/g, '');
    if (cep.length !== 8) return;
    const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const data = await res.json();
    if (!data.erro) {
        document.getElementById('endereco').value = data.logradouro;
        document.getElementById('bairro').value = data.bairro;
        document.getElementById('cidade').value = data.localidade;
        document.getElementById('estado').value = data.uf;
    }
}

modal.addEventListener('click', function(e) {
    if (e.target === this) {
        fecharModal();
    }
});

carregar();