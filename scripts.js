const itemSection = document.getElementById("items");
const addButton = document.getElementById("add");
const calculateButton = document.getElementById("calculate");
const taxAmount = document.getElementById("tax");
const tipInput = document.getElementById("tip");
const resultsSection = document.getElementById("results");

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

const sumBasePricePerParty = (itemObjects) => {

    const basePricePerParty = []; 

    for (let i=0; i<itemObjects.length; i++) {
        let flag = false;
        for (let j=0; j<basePricePerParty.length; j++) {
            if (itemObjects[i].partyName == basePricePerParty[j].partyName) {
                flag = true;
                basePricePerParty[j].itemCost += itemObjects[i].itemCost
                basePricePerParty[j].itemNames.push(itemObjects[i].itemNames[0])
            } 
        }
        if (flag == false) {
            basePricePerParty.push(itemObjects[i])
        }
    }

    return basePricePerParty;
};

const calculateTipAmountPerParty = (itemObjects) => {
    const tipPercentage = tipInput.value/100;

    for (let i=0; i<itemObjects.length; i++) {
        itemObjects[i].tipAmount = tipPercentage*itemObjects[i].itemCost;
    }

    return itemObjects;
}

const calculateTaxPercentage = (itemObjects) => {
    let sumWithoutTax = 0;
    for (let i=0; i<itemObjects.length; i++) {
        sumWithoutTax += itemObjects[i].itemCost;
    }

    const taxPercentage = taxAmount.value/sumWithoutTax;
    return taxPercentage;
};

const calculateTaxAmountPerParty = (itemObjects, taxPercentage) => {

    for (let i=0; i<itemObjects.length; i++) {
        itemObjects[i].taxAmount = itemObjects[i].itemCost*taxPercentage
    }
    return itemObjects;
}

const calculateFinalPricePerParty = (itemObjects) => {
    for (let i=0; i<itemObjects.length; i++) {
        itemObjects[i].finalPrice = itemObjects[i].itemCost + itemObjects[i].tipAmount + itemObjects[i].taxAmount;
    }

    return itemObjects;
}

const validateInputs = () => {
    const nodeListOfTriplets = itemSection.querySelectorAll('.triplet');
    const nodeListOfTripletsArr = Array.from(nodeListOfTriplets);
    let flag = true;
    let alertMessage;
    if (nodeListOfTripletsArr.length > 0 ) {
        for (const triplet of nodeListOfTripletsArr) {
            if (triplet.children[1].value.length < 1 || triplet.children[2].value.length < 1) {
                flag = false;
                alertMessage = "Item cost and party name fields cannot be empty";
                break;
            }
        }
    } else {
        flag = false;
        alertMessage = "No entries added!";
    }
    
    if (flag == true) {
        calculateResults();
    } else {
        window.alert(alertMessage);
    }
}

const displayResults = (itemObjects) => {

    const resultsTable = document.getElementById('resultsTable');
    
    resultsTable ? resultsTable.remove() : null ;

    const displayTable = document.createElement('table');
    displayTable.setAttribute('id', 'resultsTable');
    const tableHead = document.createElement('thead');

    const thNames = ['Party Name', 'Base Amount', 'Tax Amount', 'Tip Amount', 'Total Amount', 'Items']
    for (let i=0; i<thNames.length; i++) {
        const th = document.createElement('th')
        th.textContent = thNames[i];
        tableHead.appendChild(th)
    }

    displayTable.appendChild(tableHead);

    for (let i = 0; i<itemObjects.length; i++) {
        const keys = Object.keys(itemObjects[i]);
        const tr = document.createElement('tr');
        while (keys.length > 0) {
            if (keys.includes('partyName')) {
                const td = document.createElement('td');
                td.textContent = itemObjects[i].partyName;
                tr.appendChild(td);
                const removeIndex = keys.indexOf('partyName');
                keys.splice(removeIndex,1)
            } else if (keys.includes('itemCost')) {
                const td = document.createElement('td');
                td.textContent = (itemObjects[i].itemCost).toFixed(2);
                tr.appendChild(td);
                const removeIndex = keys.indexOf('itemCost');
                keys.splice(removeIndex,1)
            } else if (keys.includes('taxAmount')) {
                const td = document.createElement('td');
                td.textContent = (itemObjects[i].taxAmount).toFixed(2);
                tr.appendChild(td);
                const removeIndex = keys.indexOf('taxAmount');
                keys.splice(removeIndex,1)
            } else if (keys.includes('tipAmount')) {
                const td = document.createElement('td');
                td.textContent = (itemObjects[i].tipAmount).toFixed(2);
                tr.appendChild(td);
                const removeIndex = keys.indexOf('tipAmount');
                keys.splice(removeIndex,1)
            } else if (keys.includes('finalPrice')) {
                const td = document.createElement('td');
                td.textContent = (itemObjects[i].finalPrice).toFixed(2);
                tr.appendChild(td);
                const removeIndex = keys.indexOf('finalPrice');
                keys.splice(removeIndex,1)
            } else if (keys.includes('itemNames')) {
                const td = document.createElement('td');
                td.textContent = itemObjects[i].itemNames;
                tr.appendChild(td);
                const removeIndex = keys.indexOf('itemNames');
                keys.splice(removeIndex,1)
            }
        }
        displayTable.appendChild(tr)
    }

    resultsSection.appendChild(displayTable);

}

const calculateResults = () => {

    const itemObjects = [];

    const nodeListOfTriplets = itemSection.querySelectorAll('.triplet');
    const nodeListOfTripletsArr = Array.from(nodeListOfTriplets);

    for (const triplet of nodeListOfTripletsArr) {
        const itemObject = {
            partyName:triplet.children[2].value,
            itemCost:Number(triplet.children[1].value),
            itemNames:[triplet.children[0].value]
        }
        itemObjects.push(itemObject)
    }

    const itemObjectsUniqueParties = sumBasePricePerParty(itemObjects);

    const itemObjectsWithTip = calculateTipAmountPerParty(itemObjectsUniqueParties);

    const taxPercentage = calculateTaxPercentage(itemObjects);

    const itemObjectsWithTax = calculateTaxAmountPerParty(itemObjectsWithTip, taxPercentage);

    const itemObjectsWithTotalPerParty = calculateFinalPricePerParty(itemObjectsWithTax);

    const results = displayResults(itemObjectsWithTotalPerParty)
    console.log(results)
};

addButton.addEventListener("click", () => addEntry());

calculateButton.addEventListener("click", () => validateInputs());





