function aleatorio() {
    let x = Number (Math.random()*100);
    document.getElementById("random").value = x.toFixed(2);

}

function raiz(){
    let y = parseFloat(Math.sqrt(document.getElementById("rq").value));
    document.getElementById("resultado").value = y;
}
function potencia(){
    let n = Number(document.getElementById("base").value);
    let b = Number(document.getElementById("exp").value);
    let resultado = Math.pow(n,b);
    document.getElementById("rpt").value = resultado;
}
