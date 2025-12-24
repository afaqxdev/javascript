console.log(
    'Start Program  setTimeout'
);


// that part of code will take 2 sec to execute 
setTimeout(() => {
    console.log('i run after 2 sec');
    
}, 2000);

console.log(
    'end  Program  setTimeout'
);




console.log(
    'Start Program  setInterval'
);


//  Keeps running the code every 2000ms until you stop it. 
const intervalID=setInterval(() => {
    console.log('i run every 2 sec');
    
}, 2000);

// that dispose the function 
clearInterval(intervalID);

console.log(
    'end  Program  setInterval'
);


