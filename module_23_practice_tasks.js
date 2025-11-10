// task 1 : Find the lowest number in the array below.

// function findingLowestNumber(number){
//     let lowestNumber = number[0];
//     for(const num of number){
//         if (num < lowestNumber){
//             lowestNumber = num;
//         }
//     }
//     return lowestNumber;
// }

// const numbers = [167, 190, 120, 165, 137];
// const result = findingLowestNumber(numbers);
// console.log(result);


// task 2 : Find the friend with the smallest name.
// function friend (friendName){
//     let smallest = friendName[0];
//     for(let i of friendName){
//         if(i.length < smallest.length){
//             smallest = i;
//         }
//     }
//     return smallest;
// }

// const friendsNames = ['rahim', 'robin', 'rafi', 'ron', 'rashed'];
// const result = friend(friendsNames)
// console.log(result);

// task 3 : Your task is to calculate the total budget required to buy electronics:

// function calculateElectronicsBudget (laptop, tablets, mobile){
//     const laptopPrice = 35000;
//     const tabletPrice = 15000;
//     const mobilePrice = 20000;
//     const laptopPriceTotal = laptopPrice * laptop;
//     const tabletPriceTotal = tabletPrice * tablets;
//     const mobilePriceTotal = mobilePrice * mobile;
//     const totalElectronicsBudget = laptopPriceTotal + tabletPriceTotal+ mobilePriceTotal;
//     return totalElectronicsBudget;
// }

// const quantityOfElectronics = calculateElectronicsBudget(2, 2, 5);
// console.log(quantityOfElectronics);


// task 4 : You are given an array of phone objects, each containing information about the model, brand, and price. Your task is to write a JavaScript function named findAveragePhonePrice that takes this array as input and returns the average price of phone.


// const phones = [
//         { model: "PhoneA", brand: "Iphone", price: 95000 },
//         { model: "PhoneB", brand: "Samsung", price: 40000 },
//         { model: "PhoneC", brand: "Oppo", price: 26000 },
//         { model: "PhoneD", brand: "Nokia", price: 35000 },
//         { model: "PhoneE", brand: "Iphone", price: 105000 },
//         { model: "PhoneF", brand: "HTC", price: 48000 },
// ];

// function findAveragePhonePrice(phones){
//     let totalPrice = 0;
//     for(const phone of phones){
//         totalPrice += phone.price;;
//     }
//     const averagePrice = totalPrice / phones.length;
//     return averagePrice;
//     // return Math.round(averagePrice);
// }

// const result = findAveragePhonePrice(phones);
// console.log(result);

// task 5 : For each employee their current salary is calculated by multiplying yearly increment with experience then adding the result to the starting salary. Now calculate is the total salary has to be provided by the company in a month.

// const employees = [
//             { name: "shahin", experience: 5, starting: 20000, increment: 5000 },
//             { name: "shihab", experience: 3, starting: 15000, increment: 7000 },
//             { name: "shikot", experience: 9, starting: 30000, increment: 1000 },
//             { name: "shohel", experience: 0, starting: 29000, increment: 4000 },
// ];

// function allEmployeesChart (employeesChart){
//     let totalSalaryOfAllEmployees = 0;
//     const perEmployeeTotalSalary1 = employees[0].starting + (employees[0].increment * employees[0].experience);
//     const perEmployeeTotalSalary2 = employees[1].starting + (employees[1].increment * employees[1].experience);
//     const perEmployeeTotalSalary3 = employees[2].starting + (employees[2].increment * employees[2].experience);
//     const perEmployeeTotalSalary4 = employees[3].starting + (employees[3].increment * employees[3].experience);
//     totalSalaryOfAllEmployees = perEmployeeTotalSalary1 + perEmployeeTotalSalary2 + perEmployeeTotalSalary3 + perEmployeeTotalSalary4;
//     return totalSalaryOfAllEmployees;
// }

// const result = allEmployeesChart(employees);
// console.log(result);


// system 2

const employees = [
            { name: "shahin", experience: 5, starting: 20000, increment: 5000 },
            { name: "shihab", experience: 3, starting: 15000, increment: 7000 },
            { name: "shikot", experience: 9, starting: 30000, increment: 1000 },
            { name: "shohel", experience: 0, starting: 29000, increment: 4000 },
];


function allEmployeesChart (employeesChart){
    let totalSalaryOfAllEmployees = 0;
    for (const employee of employeesChart){
    const perEmployeeTotalSalary = employee.starting + (employee.increment * employee.experience);
    totalSalaryOfAllEmployees += perEmployeeTotalSalary;
    }

    return totalSalaryOfAllEmployees;
}

const result = allEmployeesChart(employees);
console.log(result); 