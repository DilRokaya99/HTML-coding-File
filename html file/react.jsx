import React from "react";
import ReactDom from "React-Dom";
const fname="dil";
const lname="rokka";
const num= 9;

ReactDom.render(
   /* <div>
        <h1>HELLO DILL ROKKA</h1>
        <p>
            this is a first paragraph
        </p>
    </div>
    ,document.getElementById("root")
*/

<div><h1>hello {greeting}{fname} + " " + {lname}</h1> <P>your number is {num}</P></div>,document.getElementById("root")
    );
//exercise
/*
1.create a react app from scratch
2.it should be display heading 
3.it should be display unorder list (bullet point)
4.it should be contain 3 list element
*/
const Date=new Date(2024,4,5,12);
const currentTime=date.getHours();
let greeting;
if(currentTime<12){
    gretting="good morning"
}
else if(currentTime>18){
    gretting="good afternoon"
} 
else{
    greeting="good night"
}
