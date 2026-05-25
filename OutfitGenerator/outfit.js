const prompt=require("prompt-sync")();

const tops=[];
const bottoms=[];
const shoes=[];

let input="";

console.log("Welcome to the Outfit Generator!");

while(input.toLowerCase()!=="done"||tops.length===0){
input=prompt("Enter a top, or type 'done': ");

if(input.toLowerCase()!=="done"){
tops.push(input);
}else if(tops.length===0){
console.log("Please enter at least one top.");
}
}

input="";

while(input.toLowerCase()!=="done"||bottoms.length===0){
input=prompt("Enter a bottom, or type 'done': ");

if(input.toLowerCase()!=="done"){
bottoms.push(input);
}else if(bottoms.length===0){
console.log("Please enter at least one bottom.");
}
}

input="";

while(input.toLowerCase()!=="done"||shoes.length===0){
input=prompt("Enter shoes, or type 'done': ");

if(input.toLowerCase()!=="done"){
shoes.push(input);
}else if(shoes.length===0){
console.log("Please enter at least one pair of shoes.");
}
}

let running=true;
let outfitNumber=1;

while(running){
console.log("\n--- OUTFIT GENERATOR MENU ---");
console.log("1. Generate outfit");
console.log("2. View closet");
console.log("3. Add clothing item");
console.log("4. Exit");

let choice=prompt("Choose an option: ");

switch(choice){

case "1":

const randomTop=tops[Math.floor(Math.random()*tops.length)];
const randomBottom=bottoms[Math.floor(Math.random()*bottoms.length)];
const randomShoes=shoes[Math.floor(Math.random()*shoes.length)];
const styleScore=Math.floor(Math.random()*5)+6;

console.log("\nOutfit #"+outfitNumber);
console.log("Top: "+randomTop);
console.log("Bottom: "+randomBottom);
console.log("Shoes: "+randomShoes);

if(styleScore>=8&&styleScore<=10){
console.log("Style Score: "+styleScore+"/10 - This outfit is fire.");
}else{
console.log("Style Score: "+styleScore+"/10 - This outfit is solid.");
}

outfitNumber++;
break;

case "2":

console.log("\n--- YOUR CLOSET ---");

console.log("\nTops:");
for(let i=0;i<tops.length;i++){
console.log("- "+tops[i]);
}

console.log("\nBottoms:");
for(let i=0;i<bottoms.length;i++){
console.log("- "+bottoms[i]);
}

console.log("\nShoes:");
for(let i=0;i<shoes.length;i++){
console.log("- "+shoes[i]);
}

break;

case "3":

console.log("\n1. Add top");
console.log("2. Add bottom");
console.log("3. Add shoes");

let addChoice=prompt("What do you want to add? ");

switch(addChoice){

case "1":
tops.push(prompt("Enter new top: "));
break;

case "2":
bottoms.push(prompt("Enter new bottom: "));
break;

case "3":
shoes.push(prompt("Enter new shoes: "));
break;

default:
console.log("Invalid choice.");
}

break;

case "4":
console.log("Goodbye. Stay stylish.");
running=false;
break;

default:
console.log("Invalid menu option.");
}
}