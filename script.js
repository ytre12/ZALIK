const val1Element = document.querySelector("#Value1");
const val2Element = document.querySelector("#Value2");
const val31Element = document.querySelector("#Value31");
const val32Element = document.querySelector("#Value32");
const val4Element = document.querySelector("#conteiner");


const Var = 11;
const N = 0.0001;
const h = 0.1;

// 1

const funk1 = (x) => {
    return Math.cos(11 * x) + x**((Var % 4 )+ 1);
}

const PramiPramokutMrthod = (xMax, xMin, funk) => {
    const N = 1001;
    let sum = 0;
    var dx = (xMax - xMin)/(N); 
    
    for (let i = 1; i <= N; i++) {
        sum += funk(xMin + i * dx); 
    }
    
    console.log(`res ≈ ${sum * dx}`);
    return `S ≈ ${sum * dx}`;
} 


// 2
const clearData = () => {
    x0 = 1.5;
    a = -5;
    b = 3; 
    iteration = 0;
} 

const funk2 = (x) => {
    return x * Math.log(Var + 3) + x**2 - (Var + 1);
}

const deriv2 = (x) => {
    // Похідна: ln(Var + 3) + 2x
    return Math.log(Var + 3) + 2 * x;
}

const newtonMetod = (funk, deriv) => {
    clearData();
    var x1 = x0 - funk(x0) / deriv(x0);
    
    while (Math.abs(x1 - x0) > N) {
        x0 = x1;
        x1 = x0 - funk(x0) / deriv(x0);
        iteration++;
    }
    
    // console.log(`Iteration = ${iteration}`);
    console.log(`x ≈ ${x1}`);
    return `x ≈ ${x1}`
}

// 3
const detector = (curX, curY, nextX, nextY) => {
    if ( N > Math.max( Math.abs(curX - nextX), Math.abs(curY - nextY))) {
        return false;
    }
    return true;
}

const formX = (x, y) => {
    return Math.sqrt((Var / 3) - y);
}

const formY = (x, y) => {
    return -Math.sqrt(x + (Var / 6));
}


const EasyIterationMethod = () => {
    let iteration = 0;

    let curX = 1;
    let curY = -1;

    let nextX = formX(curX, curY);
    let nextY = formY(curX, curY);

    while(detector(curX, curY, nextX, nextY)) {
        curX = nextX;
        curY = nextY;

        nextX = formX(curX, curY);
        nextY = formY(nextX, curY);
        iteration++;
    }

    console.log(`x ≈ ${nextX} y ≈ ${nextY}`);
    // console.log(`Iteration = ${iteration}`);
    return [`x ≈ ${nextX}`, `y ≈ ${nextY}`];
} 

// 4
const funk4 = (t0, y0) => {
    return (11/5 * Math.sin(t0)) - y0;
} 

const RungeKut = (x0, y0, xEnd, funk) => {
    let arrVall = [];
    while (x0 < xEnd- h / 1000) {
        var k1 = funk(x0, y0);
        var k2 = funk(x0 + h/2, y0 + (h * k1)/2);
        var k3 = funk(x0 + h/2, y0 + (h * k2)/2);
        var k4 = funk(x0 + h, y0 + h * k3);
        
        y0 = y0 + (h / 6) * (k1 + 2*k2 + 2*k3 + k4);
        x0 = x0 + h; 
        arrVall.push([x0, y0]);
    }
    console.log(arrVall);
    return arrVall;
}

// Res
const addCardRK = (arr) => {
    for (let i = 0; i < arr.length; i++){
        val4Element.innerHTML += `
        <div class="btn-flex-row">
            <p>${i + 1 + '.'}</p>
            <p>${"x ≈ " + Number(arr[i][0]).toFixed(3)}</p>
            <p>${"y ≈ " + Number(arr[i][1]).toFixed(3)}</p>
        </div>`    
    }
}

console.log("Таємний слід інтеграла");
val1Element.textContent = PramiPramokutMrthod(1 + Var/10, 0, funk1);

console.log("Пароль рівняння");
val2Element.textContent = newtonMetod(funk2, deriv2);

console.log("Дилема двох змінних");
let temp = EasyIterationMethod();
val31Element.textContent = temp[0];
val32Element.textContent = temp[1];

console.log("Сліди на часовій осі - Задача Коші");
addCardRK(RungeKut(0, 1 + (11/10), 2, funk4));