
//PASO1.Maperar los objetos (elementos) del HTML
//controles de formulario  (value)

const NUM_A = document.getElementById("numeroa");
const NUM_B = document.getElementById("numerob");


//párrafos (innerHTML)

const SUMA = document.getElementById("suma");
const RESTA = document.getElementById("resta");
const MULT= document.getElementById("multiplicacion");
const DIVI = document.getElementById("division");



function calcular(){


    NUM_A.title="Yo me llamo numeroa en HTML";
    let res_suma = parseInt(NUM_A.value) + parseInt(NUM_B.value);
    let res_resta = parseInt(NUM_A.value) - parseInt(NUM_B.value);
    let res_mult = parseInt(NUM_A.value) * parseInt(NUM_B.value);
    let res_divi = parseInt(NUM_A.value) / parseInt(NUM_B.value);
    



    SUMA.innerHTML =` La suma de ${NUM_A.value} + ${NUM_B.value} es ${res_suma}`;
    RESTA.innerHTML =` La resta de ${NUM_A.value} - ${NUM_B.value} es ${res_resta}`;
    MULT.innerHTML =` La multiplicacion de ${NUM_A.value} * ${NUM_B.value} es ${res_mult}`;
    DIVI.innerHTML =` La division de ${NUM_A.value} / ${NUM_B.value} es ${res_divi}`;
    


}