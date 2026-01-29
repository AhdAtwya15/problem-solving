/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isAnagram = function(s, t) {
    let sArr = s.split('');
    let tArr = t.split('');
    let count = 0;
    if(sArr.length !== tArr.length)
        return false

    for(let i = 0; i < sArr.length; i++){
        if(tArr.includes(sArr[i])){
            count++
            tArr.splice(tArr.indexOf(sArr[i]),1)
        }
    }
    if(tArr.length === 0 && count === sArr.length)
        return true
    else
        return false
    

  
};
console.log(isAnagram("anagram","nagaram"));
