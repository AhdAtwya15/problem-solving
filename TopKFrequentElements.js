const nums =[1,2,1,2,1,2,3,1,3,2], k = 2

//TopKFrequentElements.js


var topKFrequent = function(nums, k) {
    const count = {};
    for(let num of nums)
    {
        if(count[num])
        {
            count[num]++;
        }
        else
        {
            count[num] = 1;
        }

    }
    const arr = Array.from(Object.keys(count)).sort((a,b)=>count[b]-count[a]).slice(0, k);
    return  arr.map(Number) 
};
console.log(topKFrequent(nums, k))