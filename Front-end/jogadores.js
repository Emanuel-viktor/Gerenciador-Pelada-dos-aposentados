const $ = (id) => document.getElementById(id);
let jogadores = [
  { id: 1, nome: 'Jogador A', telefone: '', estrelas: 5, foto: '', ativo: true },
  { id: 2, nome: 'Jogador B', telefone: '', estrelas: 3.5, foto: '', ativo: true },
];
let editando = null;

for (let e = 1; e <= 5; e += 0.5) $('estrelas').add(new Option(`${String(e).replace('.', ',')} ★`, e));

$('telefone').addEventListener('input', (ev) => {
  ev.target.value = ev.target.value.replace(/\D/g, '').slice(0, 11)
    .replace(/^(\d{2})(\d)/, '($1) $2').replace(/(\d{5})(\d)/, '$1-$2');
});

function criar(tag, texto, classe) {
  const el = document.createElement(tag);
  el.textContent = texto;
  if (classe) el.className = classe;
  return el;
}

function botao(texto, acao) {
  const b = criar('button', texto);
  b.type = 'button';
  b.onclick = acao;
  return b;
}

function mostrar() {
  const termo = $('busca').value.toLowerCase();
  $('lista').replaceChildren(...jogadores.filter((j) => j.nome.toLowerCase().includes(termo)).map((j) => {
    const li = criar('li', '', j.ativo ? '' : 'inativo');
    let avatar = criar('span', j.nome[0].toUpperCase(), 'avatar');
    if (j.foto) {
      avatar = criar('img', '', 'avatar');
      avatar.src = j.foto;
      avatar.alt = '';
    }
    const dados = criar('div', j.nome, 'dados');
    dados.append(criar('small', `${String(j.estrelas).replace('.', ',')} ★${j.ativo ? '' : ' · inativo'}`));
    li.append(avatar, dados,
      botao('Editar', () => editar(j)),
      botao(j.ativo ? 'Inativar' : 'Reativar', () => { j.ativo = !j.ativo; mostrar(); }));
    return li;
  }));
  $('total').textContent = jogadores.filter((j) => j.ativo).length;
}

function editar(j) {
  editando = j;
  $('nome').value = j.nome;
  $('telefone').value = j.telefone;
  $('estrelas').value = j.estrelas;
  $('salvar').textContent = 'Salvar alterações';
  $('cancelar').hidden = false;
  $('form').scrollIntoView({ behavior: 'smooth' });
}

function limpar() {
  editando = null;
  $('form').reset();
  $('salvar').textContent = 'Cadastrar';
  $('cancelar').hidden = true;
}

$('form').addEventListener('submit', (ev) => {
  ev.preventDefault();
  const nome = $('nome').value.trim();
  if (!nome) return;
  const arquivo = $('foto').files[0];
  const dados = { nome, telefone: $('telefone').value, estrelas: Number($('estrelas').value) };
  if (arquivo) dados.foto = URL.createObjectURL(arquivo);
  if (editando) Object.assign(editando, dados);
  else jogadores.push({ id: Date.now(), foto: '', ativo: true, ...dados });
  limpar();
  mostrar();
});

$('cancelar').onclick = limpar;
$('busca').oninput = mostrar;
mostrar();
