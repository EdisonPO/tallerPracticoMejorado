
function evaluarEstudiante(notas) {
    let suma = 0;
    for (let i = 0; i < notas.length; i++) {
        suma += notas[i];
    }
    let promedio = suma / notas.length;

    if (promedio >= 7) {
        return "Aprobado";
    } else {
        return "Reprobado";
    }
}

let resultado1 = evaluarEstudiante([8, 7, 9, 6, 8]);
console.log(`Resultado del estudiante: ${resultado1}`);

function contarParesImpares(numeros) {
    let pares = 0;
    let impares = 0;

    for (let i = 0; i < numeros.length; i++) {
        if (numeros[i] % 2 === 0) {
            pares++;
        } else {
            impares++;
        }
    }

    return { pares: pares, impares: impares };
}

let resultado2 = contarParesImpares([4, 7, 10, 15, 22, 3, 8]);
console.log(`Pares: ${resultado2.pares}, Impares: ${resultado2.impares}`);

function clasificarTemperaturas(temperaturas) {
    let diasMuyCalurosos = 0;

    for (let i = 0; i < temperaturas.length; i++) {
        let temp = temperaturas[i];
        let categoria;

        if (temp < 10) {
            categoria = "frio";
        } else if (temp <= 20) {
            categoria = "templado";
        } else if (temp <= 30) {
            categoria = "calido";
        } else {
            categoria = "muy-caluroso";
        }

        switch (categoria) {
            case "frio":
                console.log(`Día ${i + 1}: ${temp}°C - Frío`);
                break;
            case "templado":
                console.log(`Día ${i + 1}: ${temp}°C - Templado`);
                break;
            case "calido":
                console.log(`Día ${i + 1}: ${temp}°C - Cálido`);
                break;
            case "muy-caluroso":
                console.log(`Día ${i + 1}: ${temp}°C - Muy caluroso`);
                diasMuyCalurosos++;
                break;
        }
    }

    return diasMuyCalurosos;
}

let resultado3 = clasificarTemperaturas([8, 15, 22, 33, 28, 35, 12]);
console.log(`Días muy calurosos: ${resultado3}`);