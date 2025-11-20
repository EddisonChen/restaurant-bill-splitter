const itemSection = document.getElementById("items");
const addButton = document.getElementById("add");
const calculateButton = document.getElementById("calculate");
const taxAmount = document.getElementById("tax");
const tipPercentage = document.getElementById("tip");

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

const sumBasePricePerPerson = () => {

    const pricePerParty = {};

    for (let i = 0; i < itemObjects.length; i++) {
        if (itemObjects[i].partyName in pricePerParty) {
            pricePerParty[itemObjects[i].partyName] += itemObjects[i].itemCost;
        } else {
            pricePerParty[itemObjects[i].partyName] = itemObjects[i].itemCost;
        }
    }

    return pricePerParty;
};

const calculateTaxPercentage = (sumWithoutTax) => {
    const taxPercentage = (taxAmount.value/sumWithoutTax).toFixed(2);
    const taxPercentageAsNumber = parseFloat(taxPercentage)
    return taxPercentageAsNumber;
};

const calculateFinalPricePerPerson = () => {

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

    const pricePerParty = sumBasePricePerPerson();

    let sumWithoutTax = 0;
    for (let i=0; i <itemObjects.length;i++) {
        sumWithoutTax += itemObjects[i].itemCost;
    }

    const taxPercentage = calculateTaxPercentage(sumWithoutTax);

    console.log(pricePerParty)

    console.log(taxPercentage)
};

addButton.addEventListener("click", () => addEntry());

calculateButton.addEventListener("click", () => calculateResults());





