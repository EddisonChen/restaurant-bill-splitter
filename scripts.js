const itemSection = document.getElementById("items");
const addButton = document.getElementById("add");
const calculateButton = document.getElementById("calculate");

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
    
    console.log(itemInformationSection)

    itemSection.appendChild(itemInformationSection)
};

const calculateResults = () => {
    const nodeList = itemSection.querySelectorAll('.triplet')
    const arr = Array.from(nodeList)
    for (const arrItem in arr) {
        console.log(arrItem.innerText)   }
    console.log(arr)
}

addButton.addEventListener("click", () => addEntry());

calculateButton.addEventListener("click", () => calculateResults());





