const naam= prompt("Enter Your Name :");

let luckyNum = [12, 10 ,9 ,7 ,2 , 1 , 0];



let userNum = Math.floor(Math.random()*13);
console.log("Juwari Name :", naam.toUpperCase());
console.log("Lucky Num:", userNum);

if(userNum === luckyNum[0]){
    console.log("YOU WIN 1000 rupees");  
}
else if(userNum === luckyNum[1]){
    console.log("150 rupiya dega !");
}

else if(userNum === luckyNum[2]){
    console.log("2 rupiya wala chocholate");
}
else if(userNum === luckyNum[3]){
    console.log("Global ke canteen mai ek chaiiiiii");
}
else if(userNum === luckyNum[4]){
    console.log("You Win 3000 rupees");
}
else if(userNum === luckyNum[5]){
    console.log("You Win 500 rupees");
}
else if(userNum === luckyNum[6]){
    console.log("You Win 5 rupees");
}
else{
    console.log("heeee heeee heee kuch nhi milega re baba!")
}

