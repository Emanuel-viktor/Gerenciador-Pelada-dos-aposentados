const $ = (id) => document.getElementById(id);
const estrelas = [5, 5, 5, 4.5, 4, 4, 4, 3.5, 3, 3, 3, 3, 2.5, 2, 2, 2, 1.5, 1.5, 1, 1, 2, 3];
const jogadores = estrelas.map((e, i) => ({ id: i, nome: `Jogador ${i + 1}`, estrelas: e }));
const presentes = new Set();
const fmt = (n) => String(n).replace('.', ',');

function embaralhar(lista) {
  for (let i = lista.length - 1; i > 0; i--) {
    const k = Math.floor(Math.random() * (i + 1));
    [lista[i], lista[k]] = [lista[k], lista[i]];
  }
  return lista;
}

function sortear(lista) {
  // 1,5 conta como 1 e só sobe para 2 se faltar gente no 2
  const todos = embaralhar([...lista]).map((j) => ({ ...j, nivel: Math.floor(j.estrelas) }));
  const conta = (n) => todos.filter((j) => j.nivel === n).length;
  for (let n = 1; n <= 4; n++) {
    for (const j of todos) {
      if (j.nivel === n && j.estrelas > n && conta(n) > 4 && conta(n + 1) < 4) j.nivel = n + 1;
    }
  }
  todos.sort((a, b) => b.nivel - a.nivel || b.estrelas - a.estrelas);

  // espalha os níveis e depois equilibra a soma
  const times = [[], [], [], []];
  const soma = (t) => t.reduce((s, j) => s + j.estrelas, 0);
  for (const j of todos) {
    const mesmos = (t) => t.filter((o) => o.nivel === j.nivel).length;
    embaralhar(times).filter((t) => t.length < 5)
      .sort((a, b) => mesmos(a) - mesmos(b) || soma(a) - soma(b))[0].push(j);
  }
  return times;
}

function atualizar() {
  $('total').textContent = presentes.size;
  $('sortear').disabled = presentes.size !== 20;
  $('times').replaceChildren();
  $('ordem').textContent = '';
}

jogadores.forEach((j) => {
  const label = document.createElement('label');
  const caixa = document.createElement('input');
  caixa.type = 'checkbox';
  caixa.onchange = () => {
    caixa.checked ? presentes.add(j.id) : presentes.delete(j.id);
    atualizar();
  };
  label.append(caixa, `${j.nome} (${fmt(j.estrelas)}★)`);
  $('presentes').append(label);
});

$('todos').onclick = () => {
  presentes.clear();
  [...$('presentes').querySelectorAll('input')].forEach((c, i) => {
    c.checked = i < 20;
    if (c.checked) presentes.add(i);
  });
  atualizar();
};

$('sortear').onclick = () => {
  const times = sortear(jogadores.filter((j) => presentes.has(j.id)));
  $('times').replaceChildren(...times.map((time, i) => {
    const caixa = document.createElement('section');
    const titulo = document.createElement('h2');
    titulo.textContent = `Time ${i + 1} · ${fmt(time.reduce((s, j) => s + j.estrelas, 0))}★`;
    const ul = document.createElement('ul');
    time.forEach((j) => {
      const li = document.createElement('li');
      li.textContent = `${j.nome} (${fmt(j.estrelas)}★)`;
      ul.append(li);
    });
    caixa.append(titulo, ul);
    return caixa;
  }));
  const [a, b] = embaralhar([1, 2, 3, 4]);
  $('ordem').textContent = `Primeira partida: Time ${a} x Time ${b}`;
  $('ordem').scrollIntoView({ behavior: 'smooth' });
};
