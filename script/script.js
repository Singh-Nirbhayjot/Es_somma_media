let v = [];
function salva() {
  let n = Number(document.getElementById('n').value);
  let ninserito = Number(document.getElementById('ninseriti').value);

  if (v.length < n) {
    v.push(ninserito);
    document.getElementById('ninseriti').innerHTML = "Numeri inseriti finora: " + v.join(", ");
    document.getElementById('ninseriti').value = "";
    document.getElementById('ninseriti').focus();
  }

  if (v.length === n) {
    let s = somma(v);
    media(n, s);
    v = [];
  }
}

function somma(v) {
  let s = 0;
  for (let i = 0; i < v.length; i++) {
    s += v[i];
  }
  return s;
}

function media(n, s) {
  let m = s / n;
  document.getElementById('risultato').innerHTML =
    "Somma: " + s + "<br>" +
    "Media: " + m.toFixed(2);
}