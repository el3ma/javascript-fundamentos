// =========================================================
// 1. ÁMBITO GLOBAL y HOISTING
// =========================================================

console.log('--- 1. ÁMBITO GLOBAL y HOISTING ---');

// 1.1 Hoisting con var (declaración sube, inicialización no)
console.log('var_hoisting:', typeof var_hoisting); // Output: undefined
var var_hoisting = 'Soy var y me puedes acceder antes de declarar (como undefined)';

// 1.2 Hoisting con let/const (TDZ: no se puede acceder antes de declarar)
try {
  console.log('let_hoisting:', let_hoisting);
} catch (error) {
  console.error('Error let_hoisting:', error.message); // Output: Cannot access 'let_hoisting' before initialization
}
let let_hoisting = 'Soy let y genero un ReferenceError en la TDZ';

try {
  console.log('const_hoisting:', const_hoisting);
} catch (error) {
  console.error('Error const_hoisting:', error.message); // Output: Cannot access 'const_hoisting' before initialization
}
const const_hoisting = 'Soy const y genero un ReferenceError en la TDZ';

// =========================================================
// 2. ÁMBITO DE FUNCIÓN vs. ÁMBITO DE BLOQUE
// =========================================================

console.log('\n--- 2. ÁMBITO DE FUNCIÓN vs. ÁMBITO DE BLOQUE ---');

var var_global = 'Global var';
let let_global = 'Global let';
const const_global = 'Global const';

function testScope() {
  // Ámbito de Función
  var var_funcion = 'Función var';
  let let_funcion = 'Función let';

  console.log('Dentro de la función:');
  console.log('var_global (var):', var_global); // Accede a la global
  console.log('let_global (let):', let_global); // Accede a la global

  if (true) {
    // Ámbito de Bloque
    var var_bloque = 'Bloque var';
    let let_bloque = 'Bloque let';
    const const_bloque = 'Bloque const';

    console.log('\nDentro del bloque:');
    console.log('var_bloque (var):', var_bloque);
    console.log('let_bloque (let):', let_bloque);
    console.log('const_bloque (const):', const_bloque);
  }

  // var_bloque es accesible AQUI, let/const_bloque NO
  console.log('\nSaliendo del bloque (dentro de función):');
  console.log('var_bloque (var):', var_bloque); // Output: Bloque var (var ignora el ámbito de bloque)
  try {
    console.log('let_bloque (let):', let_bloque);
  } catch (error) {
    console.error('Error let_bloque (dentro función):', error.message); // ReferenceError: let_bloque is not defined
  }
}

testScope();

console.log('\nSaliendo de la función (ÁMBITO GLOBAL):');
// var_funcion es accesible AQUI? NO, está limitada a la función
try {
    console.log('var_funcion (var):', var_funcion);
} catch (error) {
    console.error('Error var_funcion (global):', error.message); // ReferenceError: var_funcion is not defined
}

// =========================================================
// 3. REASIGNACIÓN y REDECLARACIÓN
// =========================================================

console.log('\n--- 3. REASIGNACIÓN y REDECLARACIÓN ---');

// 3.1 var (Permite reasignar y redeclarar)
var x = 10;
var x = 20; // Redeclaración permitida
x = 30;     // Reasignación permitida
console.log('var x:', x); // Output: 30

// 3.2 let (Permite reasignar, NO redeclarar en el mismo ámbito)
let y = 10;
// let y = 20; // SyntaxError: Identifier 'y' has already been declared
y = 30; // Reasignación permitida
console.log('let y:', y); // Output: 30

// 3.3 const (NO permite reasignar, NO permite redeclarar)
const z = 10;
// const z = 20; // SyntaxError: Identifier 'z' has already been declared
try {
  z = 30; // Reasignación NO permitida
} catch (error) {
  console.error('Error const z:', error.message); // TypeError: Assignment to constant variable.
}
console.log('const z:', z); // Output: 10 (mantiene el valor original)