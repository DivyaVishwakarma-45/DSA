/**
 * @param {number[]} arr
 * @param {Function} fn
 * @return {number[]}
 */
var filter = function(arr, fn) {
    let k = 0;
    let newarr = []
    for(let i = 0;i < arr.length;i++){
        if(fn(arr[i],i)){
            newarr[k] = arr[i];
            k++;
        }
    }
    return newarr
};