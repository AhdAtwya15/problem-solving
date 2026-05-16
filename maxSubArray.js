const  nums =  [-3, -2, -5]
var maxSubArray = function(nums) {
    let currentSum=0;
    let maxSum=-Infinity;
    for(let i=0; i<nums.length; i++)
        {
            currentSum+=nums[i];
            if(currentSum>maxSum)
                maxSum=currentSum;
            if(currentSum<0)
            {
              currentSum=0;
            }
        }    

       return maxSum;     
};

console.log(maxSubArray(nums))