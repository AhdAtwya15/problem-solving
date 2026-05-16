const   s = ["h","e","l","l","o"]
var reverseString = function(s) {
    let left=0
    let right=s.length-1
    while(left<right)
    {
        let temp=s[left]
        s[left]=s[right]
        s[right]=temp
        left++
        right--

    }
    return s
    
};  

console.log(reverseString(s))

// var reverseString = function(s) {
//     let newArr=[];
//     for (let i=s.length-1; i>=0; i--)
//         {
//             newArr.push(s[i])
//         } 
        
//     return newArr
// };
// console.log(reverseString(s))