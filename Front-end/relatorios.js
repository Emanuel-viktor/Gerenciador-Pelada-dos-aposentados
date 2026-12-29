const $ = (id) => document.getElementById(id);
const nomesMes = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];

$('mes').add(new Option('Ano inteiro', ''));
nomesMes.forEach((nome, i) => $('mes').add(new Option(nome, i)));
$('mes').value = 11;

function domingos(ano, mes) {
  const dias = [];
  for (let d = new Date(ano, mes, 1); d.getMonth() === mes; d.setDate(d.getDate() + 1)) {
    if (d.getDay() === 0) dias.push(d.getDate());
  }
  return dias;
}

// dados de exemplo: depois virão do back-end
const registros = [];
for (let mes = 0; mes < 12; mes++) {
  for (const dia of domingos(2026, mes)) {
    for (let j = 0; j < 10; j++) {
      registros.push({
        mes,
        dia,
        nome: `Jogador ${j + 1}`,
        partidas: 2 + ((dia + j) % 4),
        gols: (dia + mes + j * 3) % 4,
        assistencias: (dia + j * 2) % 3,
      });
    }
  }
}

// lista os domingos do mês escolhido
function carregarDias() {
  const mes = $('mes').value;
  $('dia').replaceChildren(new Option(mes === '' ? 'Escolha um mês' : 'Mês inteiro', ''));
  $('dia').disabled = mes === '';
  if (mes === '') return;
  domingos(Number($('ano').value), Number(mes)).forEach((d) => {
    const data = `${String(d).padStart(2, '0')}/${String(Number(mes) + 1).padStart(2, '0')}`;
    $('dia').add(new Option(data, d));
  });
}

function mostrar() {
  const mes = $('mes').value;
  const totais = {};
  const dia = $('dia').value;
  registros.filter((r) => (mes === '' || r.mes === Number(mes)) && (dia === '' || r.dia === Number(dia))).forEach((r) => {
    const t = totais[r.nome] ??= { nome: r.nome, partidas: 0, gols: 0, assistencias: 0 };
    t.partidas += r.partidas;
    t.gols += r.gols;
    t.assistencias += r.assistencias;
  });
  const campo = $('ordem').value;
  const lista = Object.values(totais)
    .map((t) => ({ ...t, media: t.partidas ? t.gols / t.partidas : 0 }))
    .sort((a, b) => b[campo] - a[campo]);

  $('tabela').replaceChildren(...lista.map((t, i) => {
    const tr = document.createElement('tr');
    [`${i + 1}º`, t.nome, t.partidas, t.gols, t.assistencias, t.media.toFixed(2).replace('.', ',')].forEach((valor) => {
      const td = document.createElement('td');
      td.textContent = valor;
      tr.append(td);
    });
    return tr;
  }));
}

$('mes').onchange = () => { carregarDias(); mostrar(); };
$('dia').onchange = mostrar;
$('ordem').onchange = mostrar;
carregarDias();
mostrar();
