function sumar (  a, b ){
    return a + b;
}
function restar ( a, b ){
    return a - b;
}
function multiplicar ( a, b ){
    return a * b;
}
function dividir ( a, b ){
    return a / b;
}

const calculadora = +prompt("Elige una operación \n 1. Sumar \n 2. Restar \n 3. Multiplicar \n 4. Dividir");
let num1,num2,total;
switch (calculadora){
    case 1: //suma
      num1 = +prompt("Ingresa un número");
      num2 = +prompt("Ingresa otro número");
      total = sumar(num1,num2);
      console.log(total);

      break;
    case 2: //resta
      num1 = +prompt("Ingresa un número");
      num2 = +prompt("Ingresa otro número"); 
      total = restar(num1,num2);
      console.log(total);
      break;

    case 3: //multiplicación
      num1 = +prompt("Ingresa un número");
      num2 = +prompt("Ingresa otro número"); 
      total = multiplicar(num1,num2);
      console.log(total);
      break;
    case 4: //división
      num1 = +prompt("Ingresa un número");
      num2 = +prompt("Ingresa otro número"); 
      total = dividir(num1,num2);
      console.log(total);
      break;
    default:
      alert("Selección no válida");
}