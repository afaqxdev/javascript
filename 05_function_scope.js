function sayHello(){
    let message='Hello';
    console.log(message);

}

// console.log(message); // not accessable beacuse it declar and initlize inside the function body
console.log(sayHello());



// function closure example 

function counter() {
  let count = 0;

  return function() {
    count++;
    console.log("Count:", count);
  };
}

let myCounter = counter();
myCounter();



// Higher-Order Function

function great(name){
    return 'Hello Sir '+name;

}


function higherOderFucntion(name,callback ){
    return callback(name);
}
console.log(higherOderFucntion('Afaq',great));



// Higher-Order Function real life example 


let numbers=[1,2,3,4];
let doubled=numbers.map(function(n){
    return n*2
});
console.log(doubled);


// map() is a built-in higher-order function.

// It takes a function as an argument.