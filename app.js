
let operacionActual = '';
let resultadoParcial = 0;
let numeros = [];
let beep = new Audio('beep.mp3');


document.querySelectorAll('.numero').forEach(function (element) {
	element.addEventListener('click', function () {

		beep.play();

		if (operacionActual === 'igual') {

			document.getElementById('pantalla').innerText = '';
			operacionActual = '';
		}

		document.getElementById('pantalla').innerText += this.innerText;
	});
});

document.getElementById('borrar').addEventListener('click', function () {

	beep.play();

	operacionActual = '';
	numeros = [];

	document.getElementById('pantalla').innerText = '';
});

document.getElementById('suma').addEventListener('click', function () {

	beep.play();

	if(document.getElementById('pantalla').innerText == '') return;

	if (operacionActual == 'igual') {
		operacionActual = 'suma';
		document.getElementById('pantalla').innerText = '';
		return;
	}

	let numeroActual = parseInt(document.getElementById('pantalla').innerText);
	numeros.push(numeroActual);

	if (operacionActual == 'resta') {
		if (numeros.length > 1) {

			resultadoParcial = numeros[0] - numeros[1];
			numeros = [];
			numeros.push(resultadoParcial);

			document.getElementById('pantalla').innerText = resultadoParcial.toExponential(3);
		}
	}

	if (operacionActual == 'multi') {
		if (numeros.length > 1) {

			resultadoParcial = numeros[0] * numeros[1];
			numeros = [];
			numeros.push(resultadoParcial);

			document.getElementById('pantalla').innerText = resultadoParcial.toExponential(3);
		}
	}

	if (operacionActual == 'div') {
		if (numeros.length > 1) {

			resultadoParcial = numeros[0] / numeros[1];
			numeros = [];
			numeros.push(resultadoParcial);

			document.getElementById('pantalla').innerText = resultadoParcial.toExponential(3);
		}
	}
	
	operacionActual = 'suma';

	if (numeros.length > 1) {

		resultadoParcial = numeros[0] + numeros[1];
		numeros = [];
		numeros.push(resultadoParcial);

		document.getElementById('pantalla').innerText = resultadoParcial.toExponential(3);
	}

	document.getElementById('pantalla').innerText = '';

});

document.getElementById('resta').addEventListener('click', function () {
	
	beep.play();

	if(document.getElementById('pantalla').innerText == '') return;

	if (operacionActual == 'igual') {
		operacionActual = 'resta';
		document.getElementById('pantalla').innerText = '';
		return;
	}

	let numeroActual = parseInt(document.getElementById('pantalla').innerText);
	numeros.push(numeroActual);

	if (operacionActual == 'suma') {
		if (numeros.length > 1) {

			resultadoParcial = numeros[0] + numeros[1];
			numeros = [];
			numeros.push(resultadoParcial);

			document.getElementById('pantalla').innerText = resultadoParcial.toExponential(3);
		}
	}

	if (operacionActual == 'multi') {
		if (numeros.length > 1) {

			resultadoParcial = numeros[0] * numeros[1];
			numeros = [];
			numeros.push(resultadoParcial);

			document.getElementById('pantalla').innerText = resultadoParcial.toExponential(3);
		}
	}

	if (operacionActual == 'div') {
		if (numeros.length > 1) {

			resultadoParcial = numeros[0] / numeros[1];
			numeros = [];
			numeros.push(resultadoParcial);

			document.getElementById('pantalla').innerText = resultadoParcial.toExponential(3);
		}
	}

	operacionActual = 'resta';

	if (numeros.length > 1) {

		resultadoParcial = numeros[0] - numeros[1];
		numeros = [];
		numeros.push(resultadoParcial);

		document.getElementById('pantalla').innerText = resultadoParcial.toExponential(3);
	}

	document.getElementById('pantalla').innerText = '';

});

document.getElementById('multi').addEventListener('click', function () {
	
	// Código para la multiplicación
	
});

document.getElementById('div').addEventListener('click', function () {

	// Código para la división
	
});

document.getElementById('igual').addEventListener('click', function () {

	beep.play();
	
	if(document.getElementById('pantalla').innerText == '') return;

	let numeroActual = parseInt(document.getElementById('pantalla').innerText);
	numeros.push(numeroActual);

	if (operacionActual == 'suma') {
		if (numeros.length > 1) {

			resultadoParcial = numeros[0] + numeros[1];
			numeros = [];
			numeros.push(resultadoParcial);

			document.getElementById('pantalla').innerText = resultadoParcial == 0
					? "0"
					: Math.abs(resultadoParcial) < 1e9 && Math.abs(resultadoParcial) >= 1e-6
						? resultadoParcial.toString()
						: resultadoParcial.toExponential(3);
		}
	}

	if (operacionActual == 'resta') {
		if (numeros.length > 1) {

			resultadoParcial = numeros[0] - numeros[1];
			numeros = [];
			numeros.push(resultadoParcial);

			document.getElementById('pantalla').innerText = resultadoParcial == 0
					? "0"
					: Math.abs(resultadoParcial) < 1e9 && Math.abs(resultadoParcial) >= 1e-6
						? resultadoParcial.toString()
						: resultadoParcial.toExponential(3);
		}
	}

	if (operacionActual == 'multi') {
		if (numeros.length > 1) {

			resultadoParcial = numeros[0] * numeros[1];
			numeros = [];
			numeros.push(resultadoParcial);

			document.getElementById('pantalla').innerText = resultadoParcial == 0
					? "0"
					: Math.abs(resultadoParcial) < 1e9 && Math.abs(resultadoParcial) >= 1e-6
						? resultadoParcial.toString()
						: resultadoParcial.toExponential(3);
		}
	}

	if (operacionActual == 'div') {
		if (numeros.length > 1) {

			resultadoParcial = numeros[0] / numeros[1];
			numeros = [];
			numeros.push(resultadoParcial);

			document.getElementById('pantalla').innerText = resultadoParcial == 0
					? "0"
					: Math.abs(resultadoParcial) < 1e9 && Math.abs(resultadoParcial) >= 1e-6
						? resultadoParcial.toString()
						: resultadoParcial.toExponential(3);
		}
	}

	operacionActual = 'igual';
});