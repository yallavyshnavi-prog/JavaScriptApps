//Async/Await logic
let movieRating =() =>{
     return new Promise((resolve,reject) =>{
    let rating =4.5;
    if(rating>4){
        resolve("Good movie");
    }
    else{
        reject("Waste of the time.");
    }
});
};
//How to call promise with Async await
const movieResult = async() =>{
    try{
      const result = await movieRating();
      console.log(result);
    }catch(error){
        console.log(error);
    }
};
movieResult();