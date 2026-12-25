let n=6;
for(let i=0;i<=n;i++){
    console.log("🙌");
    console.log("i=",i);
}
// let i=0;
// we have to re declared if needed outside the  loop
// console.log(i);

let sum=0;
for(let i=0;i<6;i++){
    sum=sum+i;
}
console.log(sum);

// while loop
let i= 0;
while(i<=5){
    console.log("😍");
    i++;
}

let count=0;
do{
    console.log("hey");
    count++;
}while(count<5);

// for of 
let name="best";
for(let val of name){
    console.log(val);
}
console.log(" ");

let size=0;
let naame="dmfjw";
for(let val of nme){
    console.log(val);
    size++;
    
}

console.log("string size= ", size);


// for in
let student={
    name:"rahul",
    age:20,
    cgpa:6,
}
for(let i in student){
    console.log(i);
    console.log("value=",student[i])
}
console.log(" ");
console.log(" ");
console.log("ptactice qu.");

for(let i=0;i<=100;i++){
    if(i%2==0){
        console.log(i);
 }
}
