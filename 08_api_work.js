// https://fakestoreapi.com/products

async function getProducts(){
   try{

    const response =await fetch('https://fakestoreapi.com/productss');

    if(response.status==200){
        const data= await response.json();
        console.log(data)
    }else{
        console.log('something went wrong ',response.status);
    }
   
   }catch(err){
    console.log(err);

   }
;}
getProducts();