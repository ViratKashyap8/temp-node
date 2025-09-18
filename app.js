/*
const amount=9;
if(amount<10){
  console.log('Small number');
} else{
  console.log('Large number');
}
console.log(`hey it's my first node app!`);
*/
/*
console.log(__dirname);
setInterval(()=>{
  console.log('hello!');
}, 1000);
*/
/*
const sayHi=(name)=>{
  console.log(`Hi ${name}!`);
};


const names=require('./4-names');
module.exports=sayHi;
require('./mind-grenade');
//console.log(names);
sayHi(names.john);
sayHi(names.peter);
*/

const _ =require('lodash');

const items=[1,[2,[3,[4]]]];

const newItems=_.flatMapDeep(items);
console.log(newItems);



