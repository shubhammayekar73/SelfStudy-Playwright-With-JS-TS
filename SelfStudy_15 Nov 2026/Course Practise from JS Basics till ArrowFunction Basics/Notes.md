------------------------------- For system data -----------------------
process.arch();
process.version();
process.platform();
---

---------------------------- For variable -----------------------

The variables like `const`, `let`, and `var` couldn't be used in the same scope for the same identifier.

arrays :

1. array create :
   let a = [2,3,4] //type 1
   let b = new Array(3) // type 2
   let c = new Array (1,2,3) // type 3
   let d = Array.of(1,2,3); // type 4
   let e = Array.from("ABC") // type 5 strictly for 1 parameter only and that too string accepted

2. array extras :
   let b = arr.length; // calculate the length of the array, and `length` is a property.
   let c= arr.at(1); // at index 1, it will be printing the value which is present at index 1 in the array.
   let d = arr.at(-1) // at index -1 from reverse it prints the last item of array
   let e = [] // empty array
   let f= ["tt" , 34, true] // mixed array

3. array add & remove
   arr.push(10) // adds 10 in end position of og array
   arr.pop() // removes last item from og array
   arr.unshift(20) // adds 20 in first in og array
   arr.shift(); // removes 1st item from og array
   arr.splice(1,1,40) // means at 1st index remove 1 item and add 40 in its place

4. array Search.
   arr.indexOf(10) // Searches in the original array from LHS whether any item present at any index has the value 10. If there is no value, or we can say no item with the value 10, in the original array, then it would print -1 in the output. -1 is nothing but the reverse index.
   arr.lastIndexOf(20) // Searches into the original array from right to left, that means from last to first. It will be searching whether there is any item as 20 in the original array. If there is no 20 present in the original array, then it would print -1 in the output.
   arr.include(200) //This particular method will return the boolean output, whether it's true or false. It will check whether the 200 is present inside any original array or not. If the 200 item is not present in the original array, then it would show the output as false. If it is present, then it will show true in the output.

let brr = [10,20,40,50]
let tests = [100,200,300]
arr.find(a=>a>20) //It will be searching in the original array, and it would like to search for those elements which are greater than 20. In the output, it should print 40 and 40. It should print as 40 because this `find` method will print the first item which matches this condition.
arr.findIndex(a=>a>=30) //This particular method will be printing the index of that particular item which matches the condition. As per the condition `A > 30` in our original array, it will be searching from left to right for which particular item is situated at which index, matches this condition, and is greater than 30. In the original array, 40 is the first matching item which is greater than 30 and matches the condition. The output of this particular statement would be 2, the index 2, whose value is 40.
arr.findLastIndex(a=>a>10) //This particular method is used to search the particular index of an item which is matching this condition: `> 10`. In the original array, the first item from the right side is 50. 50 is the item which is greater than 10, so that's why it will be printing 0124. The index would be 4.
brr.forEach(test,index) // for each loop
for(test of tests) // cleanest way of putting values in for..of loop
for(let i =10;i<10;i++) // initiallize, condition, update

3. array transform
   let arr = [50, 60, 70, 90]
   arr.map(a=>a?"Pass":"Fail") // checks condition and returns in new array. not modifying old array
   arr.filter(a=>a>50) // filters only 3 values as per condition
   arr.reduce( (sum,s)=> sum+s,0) // summmation of all array items

let brr = [[1,2],[3],[4,6,7]]
brr.flat(); // combines into 1 singular array

4. array sort
   let arr=["test","abc","zer"]
   arr.sort();

let brr=[100,2,5,233]
brr.sort((a,b)=>a-b) //sorts ascending
brr.sort((a,b)=> b-a) //sorts descending

5. array slice, concat, copy and destructuring
   let arr = [10,20,30,50,60];
   let brr = [1,2]
   arr.slice(1,4) // 4 means 4-1 means 3 ~~ output is 20, 30,50 in new arrray
   arr.slice(0) // prints all items in new arrray
   arr.slice() // prints all items in new arrray
   arr.slice(-2) // checks from end , prints 50,60

let c= arr.concat(brr) //concat type 1
let d = [...arr,...brr] // con t2
let e = ["Test"].join[" Data"]; //joins 2 arrays

let drr= [...arr] // copy type 1 and new array created without affecting og array
let err = Array.of(arr) // copy type 2 and new array created without affecting og array
let frr = slice() // copy type 3 and new array created without affecting og array

let [a,b,...d] = [10,20,30,40,50]
console.log(a) // 10
console.log(d) // rest items like 30,40,50

function test1(test){
console.log(test) // 100
}
let a = test(100)
col(a ) // a is undefined since no return value

---

let f = function (tes){

return tes;
}
let d = f("fgg")

above code can be written as arrow function
let f = test=>tes // param tes became as temp variable , => is arrow function which returns tes
