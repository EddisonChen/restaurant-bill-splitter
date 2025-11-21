const itemSection = document.getElementById("items");
const addButton = document.getElementById("add");
const calculateButton = document.getElementById("calculate");
const taxAmount = document.getElementById("tax");
const tipInput = document.getElementById("tip");

const itemObjects = [];

const addEntry = () => {
    const insertItemName = document.createElement("input");
    insertItemName.setAttribute("type","text");
    insertItemName.setAttribute("placeholder","Item Name");
    insertItemName.setAttribute("class","itemName");
    insertItemName.setAttribute("name","itemName");

    const insertItemCost = document.createElement("input");
    insertItemCost.setAttribute("type","number");
    insertItemCost.setAttribute("placeholder","Item Cost");
    insertItemCost.setAttribute("class","itemCost");
    insertItemCost.setAttribute("name","itemCost");

    const insertPartyName = document.createElement("input");
    insertPartyName.setAttribute("type","text");
    insertPartyName.setAttribute("placeholder","Party Name");
    insertPartyName.setAttribute("class","partyName");
    insertPartyName.setAttribute("name","partyName");

    const itemInformationSection = document.createElement("div");
    itemInformationSection.setAttribute("class", "triplet");

    itemInformationSection.appendChild(insertItemName);
    itemInformationSection.appendChild(insertItemCost);
    itemInformationSection.appendChild(insertPartyName);

    itemSection.appendChild(itemInformationSection);
};

const sumBasePricePerParty = () => {

    const basePricePerParty = {};

    for (let i = 0; i < itemObjects.length; i++) {
        if (itemObjects[i].partyName in basePricePerParty) {
            basePricePerParty[itemObjects[i].partyName] += itemObjects[i].itemCost;
        } else {
            basePricePerParty[itemObjects[i].partyName] = itemObjects[i].itemCost;
        }
    }

    return basePricePerParty;
};

const calculateTipAmountPerParty = (basePricePerParty) => {
    const tipPercentage = tipInput.value/100;
    const tipAmountPerParty = {};
    for (const party in basePricePerParty) {
        if (basePricePerParty.hasOwnProperty(party)) {
        tipAmountPerParty[party] = basePricePerParty[party]*tipPercentage;
        }
    }
    return tipAmountPerParty;
}

const calculateTaxPercentage = (sumWithoutTax) => {
    const taxPercentage = taxAmount.value/sumWithoutTax;
    return taxPercentage;
};

const calculateTaxAmountPerParty = (basePricePerParty, taxPercentage) => {
    const taxAmountPerParty = {};
    for (const party in basePricePerParty) {
        if (basePricePerParty.hasOwnProperty(party)) {
            taxAmountPerParty[party] = basePricePerParty[party]*taxPercentage;
        }
    }
    return taxAmountPerParty;
}

const calculateFinalPricePerParty = () => {

}

const calculateResults = () => {
    itemObjects.length = 0;

    const nodeListOfTriplets = itemSection.querySelectorAll('.triplet');
    const nodeListOfTripletsArr = Array.from(nodeListOfTriplets);

    for (const triplet of nodeListOfTripletsArr) {
        const itemObject = {
            itemName:triplet.children[0].value,
            itemCost:Number(triplet.children[1].value),
            partyName:triplet.children[2].value
        }
        itemObjects.push(itemObject)
    }

    const basePricePerParty = sumBasePricePerParty();

    const tipPerParty = calculateTipAmountPerParty(basePricePerParty);

    let sumWithoutTax = 0;
    for (let i=0; i <itemObjects.length;i++) {
        sumWithoutTax += itemObjects[i].itemCost;
    }

    const taxPercentage = calculateTaxPercentage(sumWithoutTax);

    const taxAmountPerParty = calculateTaxAmountPerParty(basePricePerParty,taxPercentage);

    // console.log(pricePerParty)

    // console.log(taxPercentage)
};

addButton.addEventListener("click", () => addEntry());

calculateButton.addEventListener("click", () => calculateResults());





