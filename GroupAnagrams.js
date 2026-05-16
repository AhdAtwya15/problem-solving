const strs = ["eat","tea","tan","ate","nat","bat"]

var groupAnagrams = function(strs) {
   let output = {}
for(let word of strs){

    let sorted = word.split('').sort().join('')
    if(output[sorted]){
        output[sorted].push(word)
    }    else{
        output[sorted] = [word]
    }
}

return Object.values(output)

}
console.log(groupAnagrams(strs));