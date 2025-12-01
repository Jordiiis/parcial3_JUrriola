function verificarCifras() {
    const n1 = document.getElementById('num1').value;
    const n2 = document.getElementById('num2').value;
    const divResultado = document.getElementById('resultado');

    if (n1 === "" || n2 === "") {
        divResultado.innerHTML = `<div class="alert alert-danger">Debe ingresar ambos números enteros.</div>`;
        return;
    }

    const numStr1 = Math.abs(parseInt(n1)).toString();
    const numStr2 = Math.abs(parseInt(n2)).toString();

    const soloPares = (str) => {
        
        return [...str].every(digito => parseInt(digito) % 2 === 0);
    };
    
    const soloImpares = (str) => {
        return [...str].every(digito => parseInt(digito) % 2 !== 0);
    };

    const check1 = soloPares(numStr1);
    const check2 = soloImpares(numStr2);

    let html = '<ul class="list-group">';

    if (check1) {
        html += `<li class="list-group-item list-group-item-success">✅ El número ${n1} cumple: Solo tiene cifras **PARES**.</li>`;
    } else {
        html += `<li class="list-group-item list-group-item-danger">❌ El número ${n1} **NO** cumple: Contiene cifras impares.</li>`;
    }

    if (check2) {
        html += `<li class="list-group-item list-group-item-success">✅ El número ${n2} cumple: Solo tiene cifras **IMPARES**.</li>`;
    } else {
        html += `<li class="list-group-item list-group-item-danger">❌ El número ${n2} **NO** cumple: Contiene cifras pares.</li>`;
    }

    html += '</ul>';
    divResultado.innerHTML = html;
}