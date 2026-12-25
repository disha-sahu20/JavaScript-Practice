price=99.99;
name="ddchd";
a=null;
b=undefined;
console.log(name);
console.log(typeof name);
// data type typeof se pta chlta h

//  7 primitive data type ;

// other than that object

const student={
    name:"disha",age:19,cgpa:8.2,isPass:true
};
// console.log se bhi print or direct console me student bhi likh skte
console.log(student);
typeof student;

// how to print key only
console.log(student["age"]);
// or student.age

// pracrice qu.
const Info={
    About:"Shradha khapra",
    Work:"Entrepreneur",
    pastWork:"ex-microsoft,DRDO",
    Followers:569+"K",
};
console.log(Info);




// conditional Statment
let num= prompt("enter a no.");
if(num%5===0){
    console.log(num,"multiple of 5")
}
else{
    console.log("not mulple 5")
}



let score=75;
let grade;
if(score>=90 && score<=100){
    grade="Pass";
}
else if(score>=75 && score<=89){
    grade="Fail";
}

console.log(grade);