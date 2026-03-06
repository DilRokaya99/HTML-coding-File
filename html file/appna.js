/* example of for of loop
let str="hello dil rokaya";
let size=0;
for(let val of str){
    console.log("val=",val);
    size++;
}
console.log("the size of string:",size);
*/
/* for in lopp is used for object */
/*
let student={
    name:"dil rokaya",
    age:20,
    cgpa:7.17,
    ispass:true,
};
for(let key in student){
    console.log("key=",key, "vlaue=",student[key]);
}
*/
//print all even number until 100
/*
for(let num=0;num<=100;num++){
 console.log("number:",num); 
 if(num%2==0){
    console.log("even num:",num);
 }  
 else{
    console.log("odd num:",num);
 }
}
*/
// gues the number(GAME)
/*
let gameNum=27;
let userNum=prompt("guess the bumber");
while(userNum!=gameNum){
    userNum=prompt("you entered wrong number, Gues agian:");
}
console.log("congratulation! you entered coreect number");
*/
// create a string
/*
let name="hello dil"// nurmal string
let obj={
    item:"copy",
    price:70,
};
//console.log("the cost of",obj.item,"is",obj.price,"rupees");
let output=`the cost of ${obj.item} is ${obj.price} rupees`;
console.log(output);
//template literal
let hello=`this is a template literal ${2+3*1}`;
console.log(hello);
//\n(escape character)\t (space)  
*/
// uppercase and lower and trim
// all strings are immutable in js
/*
let str="   Hello Dil  ";
let uppr=str.toUpperCase();
let lower=str.toLowerCase();
let trim=str.trim();
console.log(uppr);
console.log(lower);
console.log(trim);
*/
//slice,concat,replace,charAt
/*
let str="hello dil";
console.log(str.slice(1,6));
let str1="kxa";
let str2="whtsup!";
let concatinate=str1.concat(str2);
console.log(concatinate);
console.log(str.replace("hello","mug"));
console.log(str.charAt(4));
*/
//generate username with @ and length also
/*
let fullName=prompt("enter you username without space:");
let userfullname="@"+fullName+fullName.length;
console.log(userfullname);
*/
//looping in array
/*
let heros= ["dil", "bpn", "ram","shyam","hello","fuck","you","dpn"];
//for(let i=0;i<heros.length;i++){
  //  console.log(heros[i]);
//}
//using for of loop
for(let hero of heros){
    console.log(hero.toUpperCase());
}
*/
//exerciese
/*
let marks=[85,97,44,37,76,60];
let sum=0,avg;
for(let val of marks){
     sum = sum+val;  
}
console.log("total sum:",sum);
avg = sum/marks.length;
console.log("avg:",avg);
*/
/*
let item=[250,645,300,900,50];
let i=0;
//for(let val of item){
  //  console.log(`value of index${i}=${val}`);
    //let offer=val/10;
    //item[i]=item[i]-offer;
    //console.log(`value after offer=${item[i]}`)
    //i++;
//}
    for(i=0;i<item.length;i++){
        let offer=item[i]/10;
        item[i]-=offer;
    }
    console.log(item);
*/
// push,pop,concat,unshift,shift, tostring(covert array to string) method
/*let foods=['potato','litchi','tomato','apple'];
foods.push("hello");//unshift
foods.pop();//shift start to end
console.log(foods);
*/
//slice and Splice(change original array(add,remove,replace))
//let marvlheros=["thor","spideramn","ironman","antman","lol"];
///console.log(marvlheros);
//console.log(marvlheros.slice());
//use of splice 
//let arr=["bloomberg","microsoft","uber","gooogle","ibm","netflix"];
//arr.splice(0,1);//remove firsty company
//arr.splice(2,3,'ola');//remove uber and add ola
//arr.splice(5,6,"amazen");//add amzen at the end
//console.log(arr);

//CAHAPTER (5) FUNCTION
// create a function using the "function" keyword that takes a string as an argument and returnm the numebr of voweliin the string.
/*function myfunction(){
   let count=0; 
    let string="hello dil rokaya";
   for(const char of string){
    if(char==='a' || char==='e' || char==='i' || char==='o' || char==='u'){
        count++;
        
    }
   }
   console.log(string);
    console.log(count);
}
myfunction();
*/
/*
//Create an arrow function to perform the same task
const  arrowfunction= () => { 
  let count=0; 
    let string="hello dil rokaya";
   for(const char of string){
    if(char==='a' || char==='e' || char==='i' || char==='o' || char==='u'){
        count++;
        
    }
   }
   console.log(string);
    console.log("the number of vowel is:"+count);
}
arrowfunction();*/
/* foreach(callback function) loop in aaray
// for a given array of number,print the square of each value using the foreach loop;
let nums=[1,2,3,4,5];
nums.forEach((num) => {
console.log(num*num);//or num**2
})
*/
