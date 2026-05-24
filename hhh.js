// console.log("dev");
// prompt("i am abhiraj");
// console
// const countbobles=(str)=>{
// let count=0;
// for(char of str){
// if(char==="a"||char==="e"||char==="i"||char==="o"||char==="u"){count++;}
// }
// console.log(count);
// }
// for each loop for calculating square
// arr=[1,2,3];
// arr.forEach(val => {
//     console.log(val*val);
// });

// #for writing new array of same values using map
// let nums = [1,2,3];
// let a= nums.map((val)=>{return val;})
// console.log(a);


// #filter method
// let nums = [1,2,3];
//  let a= nums.filter((val)=>{return val%2==0;})
// console.log(a);
// alert ("hello");

// console.log(window);

// window..log("dev")
// console.dir(document.body.childNodes[1])
//imp*
// document.body.childNodes[1].innerText="abh";
// console.dir(document.body)

// let heading = document.getElementsByClassName("heading")
// console.dir(heading)

// let div=document.querySelector("div");
// div.style.backgroundColor="green";
// div.style.backgroundColor="purple";
// div.innerText="i a  "


// *append element
// let newbtn=document.createElement("button");
// newbtn.innerText="click me";
// newbtn.style.fontSize="25px";
// newbtn.style.height="100px";
// newbtn.style.weidth="100px";

// let div=document.querySelector("div");
// div.append(newbtn)

// *prepend method
// let newbtn=document.createElement("button");
// newbtn.innerText="click me";
// newbtn.style.fontSize="25px";
// newbtn.style.height="100px";
// newbtn.style.weidth="100px";

// let div=document.querySelector("div");
// div.prepend(newbtn)

//*before method
// let newbtn=document.createElement("button");
// newbtn.innerText="click me";
// newbtn.style.fontSize="25px";
// newbtn.style.height="100px";
// newbtn.style.weidth="100px";

// let div=document.querySelector("div");
// div.before(newbtn);


// *after method
// let newbtn=document.createElement("button");
// newbtn.innerText="click me";
// newbtn.style.fontSize="25px";
// newbtn.style.height="100px";
// newbtn.style.weidth="100px";

// let div=document.querySelector("div");
// div.after(newbtn)

// *direct method
// let newheading=document.createElement("h1");
// newheading.innerHTML="<i>i am back</i>";

// document.querySelector("h1").prepend(newheading);

// *delete method
// let div=document.querySelector("div");
// div.remove();
// newheading.remove();


// let button=document.createElement("button");
// button.innerText="click me";
// button.style.backgroundColor="red";
// button.style.color='white';

// document.querySelector("body").prepend(button);



// let para=document.querySelector("p");

// let button=document.querySelector("#btn1");
// button.onclick =(e)=>{
// console.log(e.type);
// console.log(e.target);
// console.log(e.clientX,e.clientY);
// }

// let btn1=document.querySelector("#btn1");
// let i=()=>{if (btn1.textContent==="light"){
//     document.body.style.backgroundColor="black";
//     btn1.textContent="dark";
// }else{
//     document.body.style.backgroundColor="white";
//     btn1.textContent="light";
// }};

// btn1.addEventListener("click",i)


// let btn1 = document.querySelector("#btn1");
// let currmode = "light";

// let i = () => {
//     if (currmode === "light") {
//         currmode = "dark";
//         document.body.classList.add("dark");
//          document.body.classList.remove("light");
//     } else {
//         currmode = "light";
//         document.body.classList.add("light");
//      document.body.classList.remove("dark");}
// };

// btn1.addEventListener("click", i);
 
let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector(".reset-btn");



