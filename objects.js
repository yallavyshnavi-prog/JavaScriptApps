//objects in java script
const movie_info ={
    title:"Bahubali",
    director:"Rajamouli",
    hero:"prabhas",
    heroin:"Anushka"
   };
// how to get
console.log(movie_info.director);//dot property   
console.log(movie_info["hero"]);//accesssor
//for in loop
for(let value in movie_info){
    console.log(movie_info[value]);
}
//Advanced methods in ES6
//objects.keys method
Object.keys(movie_info).forEach((key) =>{
    console.log(key);
});
//object.values method
Object.values(movie_info).forEach((val) =>{
    console.log(val);
});
//object.entries method
Object.entries(movie_info).forEach((entry) =>{
    console.log(entry[0]+ " "+entry[1]);
});
for(let [info,infoval] of Object.entries(movie_info)){
    console.log(info+ " "+infoval);
}
//nested object
const myObj = {
    name: "John",
    age: 30,
    cars: [
      {name:"Ford", models:["Fiesta", "Focus", "Mustang"]},
      {name:"BMW", models:["320", "X3", "X5"]},
      {name:"Fiat", models:["500", "Panda"]}
    ]
  };
  console.log(myObj.cars[0].models);
  //cart object
  const cartItems={
    products:[{
        pid:1, pname:"drone",price:100000},
        {pid:2,pname:"voltas ac",price:80000}
    ],
    shipping_address :{
        street_name:"KannavariThota",
        pin:522004,
        area:"Guntur"
    },
    user_info :{
        user_id:1001,
        user_name:"Jiang mu"
    }
  };
  console.log(cartItems.user_info.user_name);