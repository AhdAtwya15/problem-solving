const nums1 = [1,2,3,0,0,0]
const m = 3
const nums2 = [2,5,6]
const n = 3

var merge = function(nums1, m, nums2, n) {
    let pointer1= m - 1;
    let pointer2 = n - 1;
    let k = m + n - 1;

    while (pointer1>= 0 && pointer2 >= 0) {
        if (nums1[pointer1] > nums2[pointer2]) {
            nums1[k] = nums1[pointer1];
            pointer1--;
        } else {
            nums1[k] = nums2[pointer2];
            pointer2--;
        }
        k--;
    }
    while (pointer2 >= 0) {
        nums1[k] = nums2[pointer2];
        pointer2--;
        k--;
    }
    return nums1
};

console.log(merge(nums1,m,nums2,n))