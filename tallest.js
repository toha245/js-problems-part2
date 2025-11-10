const heights = [65, 66, 68, 72, 78, 60, 65, 66];

function getMax(numbers){
    let max = numbers[0];
    for(const num of numbers){
        if(num > max){
            max = num;
        }
    }
    return max;
}

const max = getMax(heights);
console.log('max value is', max);


// homework: min number

function getMin(minWeight){
    let min = minWeight[0];
    for(const weight of minWeight){
        if(weight < min){
            min = weight;
        }
    }
    return min;
}
const weights = [5, 3, 6, 7, 8, 12];
const result = getMin(weights);
console.log('min value is', result);




// console.log();

