//promises  and callback\

const fs = require("fs");
console.log("-----top of the file-----")

function readFile(resolve){
    console.log("readFile is called")
    setTimeout(function(){
        console.log("callback based setTimeout")
        resolve();

    }, 3000)
}

function setTimeoutPromisified(filename){
    console.log("setTimeoutPromisified called");
    //read the file and return value
    return new Promise(readFile);
}
const p = setTimeoutPromisified();

function callback(){
    console.log("timer is done ")
}

p.then(callback)
console.log("--------end of the file-------")
//in the above code the promise is used





// function random(){

// }
// let p = new Promise(random);
// console.log(p)




// function waitFor3s(resolve){
//     setTimeout(resolve, 3000)
// }

// function main(){
//     console.log(main is called)
// }

// waitFor3s(main);


// function setTimeoutPromisified(ms){
//     let p = new Promise(resolve => setTimeout(resolve, ms));
//     return;
// }

// function callback(){
//     console.log()
// }


// class Rectangle{
//     constructor(height, width, colo){
//         this.width = width;
//         this.height = height;
//         this.color = this.color;
//     }
//     area(){
//         const area = this.height*this.width
//         return area;
//     }

// }
// const rect  = new Rectangle(2,3)
// const ans  = rect.area();
// console.log(ans)



//I/O--operation
// const fs = require('fs');
// const data = fs.readFileSync('./a.txt', 'utf8')

// console.log(data);

// const data2 = fs.readFileSync('./b.txt', 'utf8')
// console.log(data2);



// function sum(n){
//     let ans = 0
//     for(let i = 0; i<=n; i++){
//         ans = ans + i;

//     }
//     return ans;
// }
// const ans = sum(100);
// console.log(ans)


// function sum(a,b){
//     return a+b;
// }
// let ans = sum(2,4)
// console.log(ans)

