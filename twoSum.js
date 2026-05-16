var twoSum = function(nums, target) { 
    const newArr={}
  for(let i=0; i<nums.length; i++)
  {
    
    const complement=target-nums[i]; // 6-3=3 , 6-2=4 , 6-4=2
    if(newArr.hasOwnProperty(complement))
        return [i, newArr[complement]]; //[2,1]

    newArr[nums[i]]=i; //{3:0 , 2:1 }
  }

};


const nums = [3,2,4];
const target = 6;
console.log(twoSum(nums, target)); 
