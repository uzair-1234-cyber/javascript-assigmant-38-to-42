function lastvalue(a,b) {
 
    var c = a + b;
    return c;
}
 console.log(lastvalue(3,4));



function leapyear(a) {
    if(a == 2000 || 2004 || 2008 || 2012 || 2016 || 2020 || 2024 || 2028 || 2032 || 2036 || 2040 || 2044 || 2048){
      console.log("this is a leap year");
    }
    else{
        console.log("this is not a leap year");
    }
    return a;
}
console.log(leapyear(prompt("enter a year")));



function areaoftrangle(a,b,c,s) {
    var area = Math.sqrt(s*(s-a)*(s-b)*(s-c));
    return area;    
 
}

console.log(areaoftrangle(3,4,5,12));



function totalmarks(a,b,c) {
    var total = a + b + c;
    return total;
}
console.log(totalmarks(80,90,100));

function persentage(params) {
    var persentage = (params / 300) * 100;
    return persentage;
}
console.log(persentage(270));

function average(params) {
    var average = params / 3;
    return average;
}
console.log(average(90));



function indexof(a,b) {
    var name = ["ali","ahmed","umer","hassan"];
    for (let i = 0; i < name.length; i++) {
       if ( name[i] === b) {
         return i;
        
    }
}
}
console.log( indexof(name,"umer"));


function removevowels() {

    var sentence =  ["hello my name is uzair"]
    var remove = ['a','e','i','o','u']
   
        sentence.replace(remove,"");
return sentence;
          
}
console.log(removevowels());



function kilomater(params) {
    var kilomater = params * 1000;
    return kilomater;
}
console.log(kilomater(5));


function meter(params) {
    var meter = params * 100;
    return meter;
}
console.log(meter(5));


function centi(params) {
    var centi = params * 10;
    return centi;
}
console.log(centi(5));

function feet(params) {
    var feet = params * 3.28084;
    return feet;
}
console.log(feet(5));



function pay(params) {
    
    if (params <= 40) {
        var pay = params * 400;
        console.log("your pay is " + pay);
    }
    else{
        var extra = params - 40;
        var pay = (40 * 400) + (extra * 500);
        console.log("your pay is " + pay);
    }
    return params;
}
pay(prompt("enter a working hours"));




// function twovow(params) {
//     var sent = "Pleases read this application and give me gratuity";

//     for (let i = 0; i < sent.length; i++) {
//         if ( sent[i] ==='aeiou', sent[i] ==='ae', sent[i] ==='ai', sent[i] ==='ao', sent[i] ==='au',
//          sent[i] ==='ea', sent[i] ==='ei', sent[i] ==='eo', sent[i] ==='eu',
//          sent[i] ==='ia', sent[i] ==='ie', sent[i] ==='io', sent[i] ==='iu')

//    console.log(sent[i]);

//         else {
//        console.log(" not found");
       
//         }
//             {
         

//         }
       
        
//     }


// }






// function currency(params) {

//     var notes = [100,50,10]
    

// }

// currency(prompt("enter a amount in rupees"));