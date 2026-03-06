//this is a basic operators
let a=23;
let b=30;
//arthmethic operator
console.log("a+b:",a+b);
console.log("a-b:",a-b);
console.log("a*b:",a*b);
console.log("a/b:",a/b);
console.log("a%b:",a%b);
//exponentiation
console.log("a**b:",a**b);
//unary operators
console.log("a--:",a--);
console.log("a++:",a++);
console.log("--b:",--b);
console.log("++b:",++b);
//comparison operators
console.log("a==b:",a==b);//equalto
console.log("a!=b:",a!=b);//not equalto
console.log("a!==b:",a!==b);//noteqalto and type
console.log("a===b:",a===b);//eqalto and type
console.log("a>b:",a>b);
console.log("a<b:",a<b);
console.log("a<=b:",a<=b);
console.log("a>b:",a>=b);
//LOgical operators
let cond1=a<b;
let cond2=a===23;
console.log("cond1 && cond2:",cond1 && cond2);//logical AND
console.log("cond1 && cond2:",a<b || a===23);//logical OR
console.log("!(a>b):",!(a>b));//logical NOT
//conditional statement 
let mode="dark";
let color;
if(mode=="dark"){
    color="black";
}
if(mode=="light"){
    color="white";
}
console.log(color);
//ternary operators(>,?,:)
let result= a<b?"dill":"not dil";
console.log("result:",result);
//switch statement
const dil="mdrokka";
switch(dil){
    case "mdrokka":
        console.log("hello how are you");
        break;
    case "nobody":
        console.log("nobody are here");
        break;
    default:
        console.log("sorry fuck you");
}
