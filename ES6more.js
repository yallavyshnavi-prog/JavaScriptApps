//multi line strings
//back tick
let desc =`Vignan's Lara Institute of Technology & Science, Guntur (VLITS), is a private, autonomous institute established in 2007.
 The institute is approved by the AICTE and is affiliated with JNTU Kakinada. 
 It has been accredited by NAAC with an 'A+' Grade. 
 Vignan's Lara offers admission to UG and PG programs in disciplines such as Computer Science Engineering, Electronics and Communication Engineering, Electrical and Electronics Engineering, Civil Engineering, Mechanical Engineering, and Master of Computer Applications.`;
 console.log(desc);
 //string interpolation
 let firstname ="vyshnavi";
 let lastname ="yalla";
 console.log(`${firstname} ${lastname}`);
 //Array destructing
 let p_names =["realme","LG","vivo"]
 let [brand1,brand2,brand3] =p_names;
 console.log(brand1);
 console.log(brand2);
 console.log(brand3);
 //object destructing
 const mvie_info ={
    moviename: "kanchana",
    director: "Raghava lawrens",
    producer: "vyshnavi",
 }
 let {moviename,director,producer} = mvie_info;
 console.log(moviename);
 console.log(director);
 console.log(producer);
 