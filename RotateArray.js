const nums = [1,2,3,4,5,6,7];
const k = 3;
var rotate = function(nums, k) 
{
    k = k % nums.length;
    const cutted = nums.splice(-k);
    nums.unshift(...cutted);
    return nums;

};
console.log(rotate(nums,k))
















// const nums = [1,2,3,4,5,6,7];
// const k = 3;
// var rotate = function(nums, k) 
// {
//     const newArr=nums.slice(-k)
//     const remainingArr=nums.slice(0,-k)
//     return newArr.concat(remainingArr)

    
// };
// console.log(rotate(nums,k)) 