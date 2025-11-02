/**
 * chair --> 3 cft
 * table --> 10 cft
 * bed --> 50 cft
*/

function woodQuantity(chairQuantity, tableQuantity, bedQuantity){
    const perChairWood = 3;
    const perTableWood = 10;
    const perBedWood = 50;

    const chairTotalWood = chairQuantity * perChairWood; 
    const tableTotalWood = tableQuantity * perTableWood; 
    const bedTotalWood = bedQuantity * perBedWood; 

    const totalWood = chairTotalWood + tableTotalWood + bedTotalWood;
    return totalWood;
}

const wood = woodQuantity(1, 1, 4);
console.log('wood needed', wood);

/**
 * shirt price --> 500
 * pant price --> 300
 * shoe price --> 900
*/


function dressQuantity(shirtQuantity, pantQuantity, shoeQuantity){
    const perShirtPrice = 500;
    const perPantPrice = 300;
    const perShoePrice = 900;

    const shirtTotalPrice = shirtQuantity * perShirtPrice;
    const pantTotalPrice = pantQuantity * perPantPrice;
    const shoeTotalPrice = shoeQuantity * perShoePrice;

    const totalPrices = shirtTotalPrice + pantTotalPrice + shoeTotalPrice;
    return totalPrices;
}

const totalDressesPrice = dressQuantity(3, 2, 2);
console.log('total dresses price:', totalDressesQuantity);
