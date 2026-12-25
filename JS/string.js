// immutable
let str="apna college";
str.length;
console.log(str[0]);

// Template Literals
// a special type of string 
let obj={
    item:"pen",
    price:10,
}

// in string
console.log("the cost of",obj.item,"is",obj.price,"rupees");

// in Template
let output=`the cost of${obj.item} is ${obj.price} rupess`;
console.log(output);

// escape charater
let str2="apna\ncollege"
let str3="apna\tcollege"
console.log(str2);
console.log(str3);
str2=str2.toUpperCase();
console.log(str2);

let methods="disha sahu";
methods=methods.replace("d","n")
console.log(methods)

let methods2="semrkvkdf"
console.log(methods2.charAt(3));

console.log(methods.concat(methods2));
console.log(" ");

