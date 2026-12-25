// ARRAYS
let marks = [99,88,77,66,55];
console.log(marks)
console.log(marks.length)
console.log(typeof marks)         //arrays is an object type at the end


//Indexing 
console.log(marks[0])
console.log(marks[4])
console.log(marks[8])
console.log(marks[-1])

marks[0] = 100                  //udpating array using index
console.log(marks)

//Loop in array
for(let i=0;i<marks.length;i++){
    console.log(marks[i]);
}

for(let i of marks){
    console.log(i);
}


// Q1 Find avg of marks
let StuM = [90,80,70,60]
console.log(StuM)
let sum = 0;
for(let i of StuM){
    sum = i +sum;
}
let avg = sum/StuM.length;
console.log("Avg marks of students is:",avg)


// Q2 Make 10% discounted array
let price=[250,645,300,900,50];
let discount = 0
for(let i of price){
    discount=i/10
    let offervalue = i - discount
    console.log(offervalue)
}
// OR
let i =0;
for(let val of price){
    let offer = val/10;
    price[i]=price[i]-offer;
    console.log(`value after offer = ${price[i]}`);
    i++
}
console.log(price)



//Push pop tostring methods
let Devices = ["laptop","Mobile","Mouse","Earburds","Tablet"];
Devices.push("Charger","Speaker","Keyboard");        //add new item at the end and change original array
console.log(Devices)      
Devices.pop()                                        //delete item from the end and change original array
console.log(Devices)
console.log(Devices.toString())                      //convert array to a string and does not change original array


let equp = ["pendrive","usb cable"]                  //adding two array using concat
let setup = Devices.concat(equp)
console.log(setup)


let newLength = setup.unshift("Monitor");           //add item at st 
console.log(newLength);
console.log(setup);

let newLength2 = setup.shift();                    //delete item at st
console.log(newLength2);
console.log(setup);

//slicing
console.log(setup);
console.log(setup.slice(1,3));    
console.log(setup.slice());

//splice (add,remove,replace)
setup.splice(1,1,100);
console.log(setup);     




//Q
// Create a arrays of company 
// remove 1st company
// replace uber with ola 
// add amazon at lst

let company=["Google","TCS","IBM","Uber","EY"]
company.shift()
console.log(company)

company.splice(2,1,"OLA")
console.log(company)

company.push("Amazon")
console.log(company)

