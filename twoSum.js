var twoSum = function(nums, target) { 
    const newArr={}
  for(let i=0; i<nums.length; i++)
  {
    
    const complement=target-nums[i];
    if(newArr.hasOwnProperty(complement))
        return [i, newArr[complement]];

    newArr[nums[i]]=i;
  }

};


const nums = [3,2,4];
const target = 6;
console.log(twoSum(nums, target)); 
