const rangos = { 'A': 91, 'B': 81, 'C': 71, 'D': 61, 'F': 0 };

function calcularNota() {
    const p1 = parseFloat(document.getElementById('p1').value);
    const p2 = parseFloat(document.getElementById('p2').value);
    const p3 = parseFloat(document.getElementById('p3').value);
    const meta = document.getElementById('meta').value;
    const divResultado = document.getElementById('resultado');

    if (isNaN(p1) || isNaN(p2) || isNaN(p3)) {
        divResultado.innerHTML = `<div class="alert alert-danger">Por favor ingrese las notas de los 3 parciales.</div>`;
        return;
    }

    const promedioParciales = (p1 + p2 + p3) / 3;
    const puntosAcumulados = promedioParciales * 0.60;
    const notaMinimaRequerida = rangos[meta];
    
    const puntosFaltantes = notaMinimaRequerida - puntosAcumulados;
    let notaExamenNecesaria = puntosFaltantes / 0.40;

    let mensaje = "";
    let claseAlerta = "";

    if (notaExamenNecesaria <= 0) {
        notaExamenNecesaria = 0;
        mensaje = `Es <strong>POSIBLE</strong>. Ya tienes los puntos suficientes sin hacer el examen.`;
        claseAlerta = "alert-success";
    } else if (notaExamenNecesaria > 100) {
        mensaje = `Es <strong>IMPOSIBLE</strong> obtener una ${meta}. Necesitarías ${notaExamenNecesaria.toFixed(2)} en el final.`;
        claseAlerta = "alert-danger";
    } else {
        mensaje = `Es <strong>POSIBLE</strong>. Necesitas una nota mínima de <strong>${Math.ceil(notaExamenNecesaria)}</strong> en el examen final.`;
        claseAlerta = "alert-info";
    }

    divResultado.innerHTML = `<div class="alert ${claseAlerta}">${mensaje}</div>`;
}