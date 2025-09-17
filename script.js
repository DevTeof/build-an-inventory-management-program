let inventory = [];

function findProductIndex(name) {
    let productName = name.toLowerCase();
    let index = inventory.findIndex(itemName => itemName.name === productName);
    return index;
}

function addProduct(obj) {
    let productName = obj.name.toLowerCase();
    let isProductNameInside = inventory.some(itemName => itemName.name === productName);
    let index = findProductIndex(obj.name);
    
    if(isProductNameInside) {
        inventory[index].quantity = inventory[index].quantity + obj.quantity;
        console.log(`${productName} quantity updated`);
    } else {
        obj.name = productName;
        inventory.push(obj) 
        console.log(`${productName} added to inventory`);
    }
}

function removeProduct(name, quantity) {
    let productName = name.toLowerCase();
    let isProductNameInside = inventory.some(itemName => itemName.name === productName);
    let index = findProductIndex(name);
    if(isProductNameInside) {
        if(inventory[index].quantity >= quantity) {
            inventory[index].quantity = inventory[index].quantity - quantity;
            if(inventory[index].quantity == 0) {
                inventory.splice(index, 1);
                console.log(`${productName} removed`);
            } else {
                console.log(`Remaining ${productName} pieces: ${inventory[index].quantity}`);
            }
            
        } else if(inventory[index].quantity < quantity) {
            console.log(`Not enough ${productName} available, remaining pieces: ${inventory[index].quantity}`);
        }
    } else {
        console.log(`${productName} not found`);
    }
}

//console.log(findProductIndex("flour"));
//console.log(findProductIndex("FloUr"));
//console.log(findProductIndex("Rice"));

//console.log()

console.log(addProduct({name: "FLOUR", quantity: 5}));
//console.log(addProduct({name: "RicE", quantity: 5}));

//console.log()

//console.log(removeProduct("FLOUR", 5))
//console.log(removeProduct("FLOUR", 10))
//console.log(removeProduct("FLOUR", 20))
//console.log(removeProduct("Egg", 5))

