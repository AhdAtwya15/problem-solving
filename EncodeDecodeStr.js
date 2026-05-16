const strs=["Hello","World","Ahd"];
class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
    
        let res=[]
        for(let i=0;i<strs.length;i++){
           
            res.push(strs[i].length+"#"+strs[i])
           

        }
    return res.join("")
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    
    decode(str) {
        let res=[]
        for (let i=0;i<str.length;i++){
            let start=i 
            while(str[start]!=="#"){
                start++ 
            }
            let length=Number(str.slice(i,start))  
            res.push(str.slice(start+1,start+1+length)) 
            i=start+length 

        }
        return res

    }
}

const solution=new Solution();
const encoded=solution.encode(strs);
console.log(encoded)
const decoded=solution.decode(encoded);
console.log(decoded)
