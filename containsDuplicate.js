/**
 * @param {number[]} nums
 * @return {boolean}
 */
var containsDuplicate = function(nums) {
    const obj={}

    for(let i=0; i<nums.length; i++)
    {
        if(obj.hasOwnProperty(nums[i]))
        {
            return true;
        }
        else {
            obj[nums[i]]=i;
        }   
    
    }
     return false  
    
};


const nums = [1,3,2,3,4];

console.log(containsDuplicate(nums)); 
