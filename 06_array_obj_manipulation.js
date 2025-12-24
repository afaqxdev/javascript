// // using the map(function ()=> )

// const name=['afaq','zahir','khan','zada']
// console.log('Name before manipulation ',name);

// const afterName=name.map(n=>
// n.toUpperCase());

// console.log('After Name Manipulation ',afterName);

// // filter()

// const user =[{
//     'name':'Afaq Zahir',
//     'mode':'Flutter Developer',
//     'active':false
// },
// {
//     'name':'Afaq Zahir',
//     'mode':'Full Stack Developer',
//     'active':true
// }];

// const modeOn= user.filter(n=> n.active);

// console.log('Mode On ',modeOn);



// //reduce 

// const marks=[10,20,30,40];
// const total =marks.reduce((pn,cn)=> pn + cn ,0);

// console.log('after apply reduce ',total);


// const result = [
//   { item: "Maths", price: 90 },
//   { item: "Physics", price: 80 }
// ];
// const afterResults=result.reduce((pn,cn)=> pn+cn.price,0)

// console.log('Results ',afterResults);


// //  find() Finds the first item that matches a condition.

// const afterNum =marks.find(n=> n>29)

// console.log('after apply find  ',afterNum);


// //  includes()


// console.log(name.includes('zahir'))
// const roles = ["admin", "editor"];
// if(roles.includes('admin')){
// console.log("Access granted.");

// }



//Object destructuring and spread/rest ...
const userData= {
  name1 :"Afaq Zahir" ,
  role:'Fullter Developer '

}

const { name1  }=userData;
console.log(name1)
;
function greet({name2}){
  console.log("hi ",name2);
  
}

console.log(greet({name2:'Uzair',age :30}));



///  Spread (...)


const userDataCopy={...userData};
console.log(userDataCopy);
const nums = [1, 2, 3];
const copy = [...nums];

copy.push(4);

console.log(nums); // [1, 2, 3] ✅ original safe
console.log(copy); // [1, 2, 3, 4]



const nums2=[4,5,6]
const combineNumb=[...nums,...nums2]; // it combine the num + nume
console.log(combineNumb); 


// Update Values in Object throgub spread 



const settings = { theme: "dark", fontSize: 14 };
  console.log(settings);

const newSetting ={
  ...settings, fontSize:16}
  console.log(newSetting);
  


  


  const user = { fullName: "Ali", age: 25, city: "Peshawar" };
const {fullName ,...assa}=user; 
 console.log(assa);


 function sum (...numb){
  return numb.reduce((a,b)=> a+b,0)
 }

 console.log(sum(1,2,3,4,5,6));
 

 console.log([...'hello']);