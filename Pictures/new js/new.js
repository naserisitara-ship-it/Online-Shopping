function greeting(name,lastname,gender){
    switch(gender){
        case"male":
        return "Hi your name" +" " + name +" " +"your lastname," +lastname + "and you are mister"
        break;
        default:
    return "Hi your name" +" " + name +" " +"your lastname,"+" " +lastname+" " + "and you are mis"
    break;
    }

}
 const resulte = greeting("Zahra","qambari","female")

   const name = "Shala"
   const lastName = "Naseri"
   const age = "21"
   const res = "You are" +" " +name +" " +lastName +" " +"and you are" +" " + age +" " +"years old"
//    template literal
// `You are ${name} ${lastname} ${your age}`
const nam = "Sara" 
const las = "Yawari"
const fatherName = "Mohammad"
const student = "At Sahrifi center" 
const re = `Hi my name is ${nam} my lastname ${las} my father name is ${fatherName} and iam studying ${student}`

// ternary opretor
const score = 90;
if(score>50){
    console.log("You passed the exam successifuli")
}
else{
    console.log("You failed")
}
// FUNCTION
const jm = (a,b)=>a+b;
 const retu = jm(70,50)
// function  defulte argument
function salam(ism="Zahra"){
    console.log(`Hello how can healpe you? ${ism}`);
}
salam()
// speard oprator
const j =(...z)=>{
    let total = 0;
    for(let i=0; i<9; i++){
        total= total+z[i];

    }
    console.log(total);
}
j(1,2,3,4,5,6,7,8,9);