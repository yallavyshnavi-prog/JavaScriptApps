//promises logic in java script
const movieRating = new Promise((resolve,reject) =>{
     let rating = 4.5;
     if(rating>4){
        resolve("good movie");
     }
     else{
        reject("boss waste of our time");
     }
});
//call promises
movieRating.then((result) =>{
    console.log(result);
}).catch((result) =>{
    console.log(result);
})