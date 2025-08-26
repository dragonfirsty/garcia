// Function 1
//https://www.hackerrank.com/challenges/compare-the-triplets/submissions/code/444331637
function compareTriplets(a, b) {
    let res = [0,0]
    
    for(let i = 0;i< 3;i++){
        if(a[i]> b[i]){
            res[0]+= 1
        }
        if(a[i] < b[i]){
            res[1]+= 1
        }
        
    }
    return res
    
}
// Function 2
// https://www.hackerrank.com/challenges/a-very-big-sum/submissions/code/295960263
function aVeryBigSum(arr) {
       let result = 0

    for(let i= 0; i < arr.length; i++){
        result += arr[i]
    }
    return result

}

// Function 3
//https://www.hackerrank.com/challenges/diagonal-difference/submissions/code/444379466

function diagonalDifference(arr) {
    let left = 0
    let rigth = 0
    
    for(let i = 0;i<arr.length;i++){
        left += arr[i][i]
        rigth += arr[i][arr.length - 1 - i] 
    }
    return Math.abs(left - rigth)
}

// Function 4
//https://www.hackerrank.com/challenges/plus-minus/submissions/code/444379667
function plusMinus(arr) {
    let arrRes = [0,0,0]
    
    for(let i = 0;i< arr.length;i++){
        if(arr[i] > 0){
            arrRes[0]++
        }
        else if(arr[i] < 0){
            arrRes[1]++
        }
        else if(arr[i] == 0){
            arrRes[2]++
        }
    }
    console.log(arrRes[0] / arr.length)
    console.log(arrRes[1] / arr.length)
    console.log(arrRes[2] / arr.length)
}

// Function 5
//https://www.hackerrank.com/challenges/staircase/submissions/code/444377851
function staircase(n) {
    let array = new Array(n).fill(" ")
    
    for(let i = n;i > 0;i--){
        array[i-1] = "#"
        console.log(array.join(""))
    }
    
}











function test(){

compareTriplets()
aVeryBigSum()
diagonalDifference()
plusMinus()
staircase(6)

}