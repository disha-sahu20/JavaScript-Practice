function functionName(){                
    console.log("hello world")           // define
}

functionName();                          // call

// how to take input;

function inputFunction(msg,msg2){         // this will not work outside the function                              
    console.log(msg);                     
    console.log(msg+msg2);
}

inputFunction("hello","world");

function sum(a,b){
    return a+b;
}

// Arrow function
const arrowSum = (a,b) => {                  
    console.log(a+b);
}

arrowSum(3,4);

let print=()=>{
    console.log("hggfy");
}
print();


console.log("practice qu.");
// first using string 
let str="hello";
let size=0;
for(let i of str){
    if(i=="a"||i=="e"|| i=="o" || i=="i"||i=="u"){
    size++;
    }    
}
console.log("there are",size,"vowel");


// using fuction 
function vowel(input){
    let size=0;
    for(let i of input){
    if(i=="a"||i=="e"|| i=="o" || i=="i"||i=="u"){
    size++;
    }    
}
   console.log("there are ",size, "vowel");
}
vowel("eigdtwe");

let findVowel=(str)=>{
    let size=0;
    for(let i of str){
     if(i=="a"||i=="e"|| i=="o" || i=="i"||i=="u"){
        size++;
    }

}
console.log(size);
}

findVowel("hii");

// for each Function is  use for object data types



let arr = [1,2,3,4];
arr.forEach(function printVal(val){         // val is from aaray
    console.log(val);
}
);                               // automatically print no need to call
                                // fuction calling back and printing it;

//using arrow fuc mostly

let city=["pune","delhi","mumbai"];
city.forEach((val)=>{
    console.log(val.toUpperCase());                 // val is from the array
});

console.log(city);         // no change 

//  not use for strings
//  it is higher order function
//  higher order functions are those that takes function as input

// methods of array
let nums =[45,55,33];

let newarr=nums.map((val)=>{
   console.log(val**2);                // similar as for each but retruns a new arr  so used to make copy also
});


let even=[1,2,3,4,5];                    
let evenNum= arr.filter((val)=>{         // like if-else  for conditions return a new arr
    return val%2===0;
})

console.log(evenNum);

let arrr=[1,2,6,4,5];

let output=arrr.reduce((pre,cur)=>{
    return pre+cur;
});
console.log(output);             // pre = first value , curr =next to pre       here 1 is pre 2 is curr 1+2=3 now this 3 is pre and the 6 is curr


let arry = [1,2,4];
let gff=arry.reduce((pre,curr)=>{
    return pre>curr?pre:curr;
})

console.log(gff)

