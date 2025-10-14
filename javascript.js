//primitive
let an=6;
let b=an;
    an=4;
    console.log(b);//  o/p 6 unchanged because pass by value
//----------------------------------------------------------------------------------------

//non primitive
let obj1={age:23};
let obj2=obj1;
obj1.age=50;
console.log(obj2.age); // o/p 50 chenged 
//----------------------------------------------------------------------------------------

//function using console
function sum(a,b){
    console.log(a+b);
}
sum(5,5);
//----------------------------------------------------------------------------------------

//function using return
function add(a,b){
    return a+b;
}
console.log(add(2,2));
//----------------------------------------------------------------------------------------

//arrow function console (not using function keyword using const or etc..)
const addtion=(a,b,c)=>{
    console.log(a+b+c);
}
addtion(1,3,3);
//----------------------------------------------------------------------------------------

// arrow function return
 const adding=(a,b,c)=>{
    return a+b+c;
}
console.log(adding(1,3,3));
//----------------------------------------------------------------------------------------

//13.10.2025 map function
function doub(num){
    return num*2;
}
let arr=[2,3,4,5,6,7];
let doubArray=arr.map(doub);
console.log(doubArray);

const tri=arr.map((n)=>n*3)
console.log(tri);
//odd or even
function oddEven(num)
{
    if(num%2===0)
    {
        return true;
    }
    else{
        return false;
    }
}
let array=[2,3,4,5,6];
let check=array.map(oddEven);
console.log(check);

//using filter function
function odd(num)
{
    return num%2!==0
}
let oddNumber=array.filter(odd);
console.log(oddNumber);

//arrow function mul of 5
const Arrow=(m)=>{
   return  m.filter((num)=>num%5==0);   
}
let A=[13,15,25,35];
console.log(Arrow(A));
// reduce
let array1=[1,2,3,4,5,6];
let sun=array1.reduce((product,current)=>{
    return product*current;
}, 1)
console.log(sun);

//task map*3 -> filter even num -> reduce sum
function map1(n)
{
    return n*3;
}
let task=[1,2,3,4,5,6];
let mapmul=task.map(map1);
console.log(mapmul);
function filter1(m){
    return m%2==0;
}
let filterEven=mapmul.filter(filter1);
console.log(filterEven);
let sum1=filterEven.reduce((product,current)=>
{
    return product+current;
}, 0)
console.log(sum1);
 
// above same code in reduce no.of line code
  let a=[1,2,3,4,5,6];
    let ans=a.map((n)=>n*3)
        .filter((sum,cur)=>{
         return sum+cur;
         }, 0)
         console.log(ans); 
//----------------------------------------------------------------------------------------

//Destructuring
let de=[1,2,3,4,6];
const [one,,two]=de;
console.log(two);

//rest of them 
const [on,...tw]=de;
console.log(tw);
console.log(on);

//spread (merge)
const  mer=[0,de,7,8];
console.log(mer);

//another spread operation
const ob1={x:3,y:5};
const ob2={x:10,z:15}; //x will override because it's object
const spread1={ob1,ob2};
const spread={...ob1,...ob2};
console.log(spread1);
console.log(spread);
//----------------------------------------------------------------------------------------

//promise
const pro=new Promise((resolve,reject)=>{
     setTimeout(()=>{
        const success=true;
        if(success===true)
        {
            resolve('resolved successfully');
        }
        else
        {
            reject('rejected');
        }
   
}, 2000);
});

console.log('before promise ');
pro.then(result=>console.log(result))
        .catch(err=>console.log(err))
        .finally(()=>console.log('promise complete'))
 
console.log('after excution');
//----------------------------------------------------------------------------------------

//fetch
// Fetch single post
fetch('https://jsonplaceholder.typicode.com/posts/1')
    .then(response => response.json())
    .then(data => console.log('Single post:', data))
    .catch(err => console.log(err));

// Fetch all posts and log titles
fetch('https://jsonplaceholder.typicode.com/posts')
    .then(response => response.json())
    .then(data => data.forEach(post => console.log('Title:', post.title)))
    .catch(err => console.log(err));
//----------------------------------------------------------------------------------------

//string literals
let myName='vishnu';
let age=21
console.log(`i am ${myName} and my age is ${age}`);
//----------------------------------------------------------------------------------------

//stack (LIFO)
const Mul=(ab,cd)=>{
    return ab*cd;
}
const sqr=(n)=>{
    const s=Mul(n,n);
    return s;
}
const Print=(n)=>{
    const p=sqr(n);
    console.log(p);
}
Print(4);


//----------------------------------------------------------------------------------------

//micro task macro task
console.log('first micro');
Promise.resolve().then(console.log("promise is micro task"));
setTimeout(()=>
{
    console.log("setTimeouts is macro task");
}, 2000);
 console.log("last console is micro task"); 