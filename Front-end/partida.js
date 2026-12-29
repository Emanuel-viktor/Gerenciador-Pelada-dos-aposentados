const $ = (id) => document.getElementById(id);
const DURACAO = 8 * 60 * 1000;
const times = [1, 2, 3, 4].map((n) => ({
  nome: `Time ${n}`,
  jogadores: [1, 2, 3, 4, 5].map((k) => `Jogador ${(n - 1) * 5 + k}`),
}));

times.forEach((t) => Object.assign(t, { v: 0, e: 0, d: 0, gf: 0, gs: 0 }));

function mostrarTabela() {
  const ordem = [...times].sort((a, b) => b.v - a.v || (b.gf - b.gs) - (a.gf - a.gs) || b.gf - a.gf);
  $('tabela').replaceChildren(...ordem.map((t) => {
    const tr = document.createElement('tr');
    [t.nome, t.v, t.e, t.d, t.gf, t.gs].forEach((valor) => {
      const td = document.createElement('td');
      td.textContent = valor;
      tr.append(td);
    });
    return tr;
  }));
}

// fila: os dois primeiros estão em campo
let fila = [...times].sort(() => Math.random() - 0.5);
let gols = [], restante = DURACAO, fim = null, relogio = null, lado = 0;
let sequencia = { time: null, vitorias: 0 };

const placar = (i) => gols.filter((g) => g.lado === i).length;
const acabou = () => restante <= 0 || placar(0) === 2 || placar(1) === 2;

function mostrar() {
  const seg = Math.ceil(restante / 1000);
  $('tempo').textContent = `${String(Math.floor(seg / 60)).padStart(2, '0')}:${String(seg % 60).padStart(2, '0')}`;
  [0, 1].forEach((i) => {
    $(`nome${i}`).textContent = fila[i].nome;
    $(`gols${i}`).textContent = placar(i);
    $(`gol${i}`).disabled = placar(0) === 2 || placar(1) === 2;
  });
  $('iniciar').textContent = relogio ? 'Pausar' : restante < DURACAO ? 'Continuar' : 'Iniciar';
  $('iniciar').disabled = acabou();
  $('desfazer').disabled = !gols.length;
  $('fila').textContent = `${fila[2].nome} e ${fila[3].nome}`;
  $('lances').replaceChildren(...gols.map((g) => {
    const li = document.createElement('li');
    li.textContent = `⚽ ${fila[g.lado].nome}: ${g.autor}${g.assistente ? ` (assistência: ${g.assistente})` : ''}`;
    return li;
  }));
}

function pausar() {
  if (relogio) restante = Math.max(0, fim - Date.now());
  clearInterval(relogio);
  relogio = null;
}

function conferir() {
  if (acabou()) {
    pausar();
    $('aviso').textContent = 'Fim de jogo! Confira os gols e encerre a partida.';
    navigator.vibrate?.(800);
  }
  mostrar();
}

$('iniciar').onclick = () => {
  if (relogio) pausar();
  else {
    // usa o horário do aparelho: não atrasa com a tela bloqueada
    fim = Date.now() + restante;
    relogio = setInterval(() => {
      restante = Math.max(0, fim - Date.now());
      conferir();
    }, 250);
  }
  mostrar();
};

[0, 1].forEach((i) => {
  $(`gol${i}`).onclick = () => {
    lado = i;
    const nomes = fila[i].jogadores;
    $('tituloGol').textContent = `Gol do ${fila[i].nome}`;
    $('autor').replaceChildren(...[...nomes, 'Gol contra'].map((n) => new Option(n)));
    $('assistente').replaceChildren(new Option('Sem assistência', ''), ...nomes.map((n) => new Option(n)));
    $('janela').returnValue = '';
    $('janela').showModal();
  };
});

$('janela').addEventListener('close', () => {
  if ($('janela').returnValue !== 'ok') return;
  const autor = $('autor').value;
  let assistente = $('assistente').value;
  if (autor === 'Gol contra' || autor === assistente) assistente = '';
  gols.push({ lado, autor, assistente });
  conferir();
});

$('desfazer').onclick = () => {
  gols.pop();
  $('aviso').textContent = '';
  mostrar();
};

$('encerrar').onclick = () => {
  if (!confirm(`Encerrar em ${placar(0)} x ${placar(1)}?`)) return;
  pausar();
  const [a, b, c, d] = fila;
  const diferenca = placar(0) - placar(1);
  [a, b].forEach((time, i) => {
    time.gf += placar(i);
    time.gs += placar(1 - i);
    const saldo = i === 0 ? diferenca : -diferenca;
    time[saldo > 0 ? 'v' : saldo < 0 ? 'd' : 'e']++;
  });
  if (!diferenca) {
    fila = [c, d, ...(Math.random() < 0.5 ? [a, b] : [b, a])];
    sequencia = { time: null, vitorias: 0 };
    $('aviso').textContent = 'Empate: saem os dois.';
  } else {
    const [venceu, perdeu] = diferenca > 0 ? [a, b] : [b, a];
    const vitorias = sequencia.time === venceu ? sequencia.vitorias + 1 : 1;
    if (vitorias === 3) {
      fila = [c, d, venceu, perdeu];
      sequencia = { time: null, vitorias: 0 };
      $('aviso').textContent = `${venceu.nome} ganhou 3 seguidas e descansa.`;
    } else {
      fila = [venceu, c, d, perdeu];
      sequencia = { time: venceu, vitorias };
      $('aviso').textContent = `${venceu.nome} fica (${vitorias} de 3).`;
    }
  }
  gols = [];
  restante = DURACAO;
  mostrar();
  mostrarTabela();
};

mostrar();
mostrarTabela();
