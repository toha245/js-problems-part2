const jim = 256;
const tim = 289;
const kim = 168;

if(jim > tim && jim > kim){
    console.log('jim is the ultimate boss');
}
else if(tim > jim && tim > kim){
    console.log('tim is the boss');
}
else{
    console.log('kim is the kardashians boss');
}


function maxOfThree(num1, num2, num3){
    if(num1 > num2 && num1 > num3){
    return 'num1 is the ultimate boss';
    }
    else if(num2 > num1 && num2 > num3){
    return 'num2 is the boss';
    }
    else{
    return 'num3 is the kardashians boss';
    }
}

const result = maxOfThree(95, 995, 98);
console.log(result);

//-----------------
const max = Math.max(12, 45, 95, 2, 3, 5,);
console.log('max using Math.max', max);