//types of loops
/*
1.for loop
2.while loop
3.do whileloop
4.for of loop
5.for in loop etc.
//print the even number  EXERCISE 
 for(let i=1;i<=100;i++){
   // console.log("i=",i);
     if(i%2==0){
        console.log("even number is:",i);
    }
}
// game number 
let gameNum=30;
let userNum=prompt("enter any  number");
    console.log("userguese number is:",userNum);
while(userNum != gameNum){
    userNum=prompt("you entered wrong number, please guese again");
}
console.log("congratulation you are win");

//STRING
let str="    Dil Bahadur Rokaya    ";
console.log("total string  lengths are:",str.length);
str =str.toUpperCase();
console.log("capital strings are:",str);
str =str.toLocaleLowerCase();
console.log("small strings are:",str);
// removes the whitespace
console.log(str.trim());

//string method in js
let str="1,2,4,5,6,7,8,9";
console.log(str.slice(3));//return the part of string
let str1="Dil";
let str2="Rokka";
let result=str1.concat(str2);//join the two string 
console.log(result);
//
let str="Hello dil";
console.log(str.replace("H","b"));//replace the add new str and remove another str
console.log(str.charAt(3));
//EXERCISE
let fullname=prompt("enter fullname without spaces:");
let username="@" + fullname + fullname.length;
console.log("your name:",username);

//example of for of and for in loop
let str="dill rokka";
//for(let i of str){
   // console.log("i=",i);
//}
for(let i in str){
    console.log("i=",i);
}
   //ARRAY
  // let heros=["dil","dpn","siddirm","anu","rabin","bpn","vm"];
   //for(let i=0;i<heros.length;i++){
  //  console.log(heros[i]);
  // }
 //for(let hero of heros){
   // console.log(hero);
 //}
 //EXERCISE .......
 let marks=[85,97,44,37,76,60];
 let sum=0;
 for(let val of marks){
     sum+=val;
 }
 console.log("sum of marks:",sum);
 let avg=(sum)/6;
 console.log("avg of marks:",avg);

//next exercise 
let item=[250,645,300,900,50];
for(let i=0;i<item.length;i++){
    let offer=item[i]/10;
    item[i]-=offer;
}
console.log("offer:",item);

//next exercise 
let item=["dil","dpn","hari"];
item.push("bpn","aksya");//push
console.log(item);
item.pop(1);//pop
item.toString();
item.unshift("dilli","rokka");
item.shift(1);
item.splice(1,3,44);//add delete replace
*/
//NEXT ECERSICE
let comp=["bloomberg","microsoft","uber","google","ibm","netflix"];
comp.shift(1);
comp.splice(1,2,"ola");
comp.push("amazen");
console.log(comp);