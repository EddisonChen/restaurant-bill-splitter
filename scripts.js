const itemSection = document.getElementById("items");
const addButton = document.getElementById("add");
const calculateButton = document.getElementById("calculate");
const taxAmount = document.getElementById("tax");
const tipInput = document.getElementById("tip");
const resultsSection = document.getElementById("results");
const tipType = document.getElementById("tipType");
const triplets = document.getElementsByClassName("triplet")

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

    const deleteTripletButton = document.createElement("button");
    deleteTripletButton.setAttribute("class", "deleteButton");
    deleteTripletButton.innerHTML = "Delete";

    const itemInformationSection = document.createElement("div");
    itemInformationSection.setAttribute("class", "triplet");

    deleteTripletButton.addEventListener("click", () => {
        itemInformationSection.remove();
    });

    itemInformationSection.appendChild(insertItemName);
    itemInformationSection.appendChild(insertItemCost);
    itemInformationSection.appendChild(insertPartyName);
    itemInformationSection.appendChild(deleteTripletButton);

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

    if (tipType.checked) {
        for (let i=0; i<itemObjects.length; i++) {
            itemObjects[i].tipAmount = tipPercentage*(itemObjects[i].itemCost + itemObjects[i].taxAmount);
        }
    } else {
        for (let i=0; i<itemObjects.length; i++) {
            itemObjects[i].tipAmount = tipPercentage*itemObjects[i].itemCost;
        }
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

    const thNames = ['Party','Base', 'Tax+Tip', "Total"]
    for (let i=0; i<thNames.length; i++) {
        const th = document.createElement('th')
        th.textContent = thNames[i];
        tableHead.appendChild(th)
    }

    displayTable.appendChild(tableHead);

    for (let i = 0; i<itemObjects.length; i++) {
        const keys = Object.keys(itemObjects[i]);
        const filteredKeys = keys.filter((key) => key == "partyName" || key == "itemCost" || key == "taxAmount" || key == "finalPrice");
        const tr = document.createElement('tr');
        while (filteredKeys.length > 0) {
            if (filteredKeys.includes('partyName')) {
                const td = document.createElement('td');
                td.textContent = itemObjects[i].partyName;
                tr.appendChild(td);
                const removeIndex = filteredKeys.indexOf('partyName');
                filteredKeys.splice(removeIndex,1)
            } else if (filteredKeys.includes('itemCost')) {
                const td = document.createElement('td');
                td.textContent = (itemObjects[i].itemCost).toFixed(2);
                tr.appendChild(td);
                const removeIndex = filteredKeys.indexOf('itemCost');
                filteredKeys.splice(removeIndex,1)
            } else if (filteredKeys.includes('taxAmount')) {
                const td = document.createElement('td');
                td.textContent = (itemObjects[i].taxAmount + itemObjects[i].tipAmount).toFixed(2);
                tr.appendChild(td);
                const removeIndex = filteredKeys.indexOf('taxAmount');
                filteredKeys.splice(removeIndex,1)
            } else if (filteredKeys.includes('finalPrice')) {
                const td = document.createElement('td');
                td.textContent = (itemObjects[i].finalPrice).toFixed(2);
                tr.appendChild(td);
                const removeIndex = filteredKeys.indexOf('finalPrice');
                filteredKeys.splice(removeIndex,1)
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

    const taxPercentage = calculateTaxPercentage(itemObjectsUniqueParties);

    const itemObjectsWithTax = calculateTaxAmountPerParty(itemObjectsUniqueParties, taxPercentage);

    const itemObjectsWithTip = calculateTipAmountPerParty(itemObjectsWithTax);

    const itemObjectsWithTotalPerParty = calculateFinalPricePerParty(itemObjectsWithTip);

    displayResults(itemObjectsWithTotalPerParty)
};

addButton.addEventListener("click", () => addEntry());

calculateButton.addEventListener("click", () => validateInputs());





