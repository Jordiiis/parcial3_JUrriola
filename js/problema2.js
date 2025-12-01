function generarMatriz() {
  
    const filas = parseInt(document.getElementById('filas').value);
    const cols = parseInt(document.getElementById('columnas').value);
    const divResultado = document.getElementById('resultado');

    if (isNaN(filas) || isNaN(cols) || filas < 1 || cols < 1) {
        divResultado.innerHTML = `<div class="alert alert-danger">Por favor ingrese dimensiones válidas (números mayores a 0).</div>`;
        return;
    }
    const rand = () => Math.floor(Math.random() * 100) + 1;    
    let matriz = [];
    
    for (let i = 0; i < filas; i++) {
        matriz[i] = new Array(cols).fill(0);
    } matriz[0][0] = rand();
    
    if (cols > 1) {
        matriz[0][cols - 1] = rand();
    } if (filas > 1) {
        matriz[filas - 1][0] = rand();
    } if (filas > 1 && cols > 1) {
        matriz[filas - 1][cols - 1] = rand();
    }

    
    let sumaEsquinas = 0;
    
    sumaEsquinas += matriz[0][0];
    if (cols > 1) sumaEsquinas += matriz[0][cols - 1];
    if (filas > 1) sumaEsquinas += matriz[filas - 1][0];
    if (filas > 1 && cols > 1) sumaEsquinas += matriz[filas - 1][cols - 1];


    
    let htmlTabla = '<div class="table-responsive"><table class="table table-bordered text-center" style="width: auto; margin: 0 auto;">';

    for (let i = 0; i < filas; i++) {
        htmlTabla += '<tr>';
        for (let j = 0; j < cols; j++) {
            let valor = matriz[i][j];
            let estilo = "";

            
            if (valor !== 0) {
                estilo = "background-color: #d1e7dd; font-weight: bold; color: #0f5132;"; // Estilo verde claro tipo Bootstrap
            }
            
            htmlTabla += `<td style="${estilo}">${valor}</td>`;
        }
        htmlTabla += '</tr>';
    }
    htmlTabla += '</table></div>';

    divResultado.innerHTML = `
        <div class="card p-3 shadow-sm">
            <h5 class="card-title text-center">Matriz Generada (${filas} x ${cols})</h5>
            <div class="my-3">
                ${htmlTabla}
            </div>
            <div class="alert alert-success text-center">
                <strong>Suma de las esquinas: ${sumaEsquinas}</strong>
            </div>
        </div>
    `;
}