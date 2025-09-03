// services/cart.js

async function addItem(userCart, item) {
    userCart.push(item); 
    console.log(`✅ Item "${item.name}" adicionado ao carrinho.`);
}

async function calculateTotal(userCart) {
    const total = userCart.reduce(
        (sum, item) => sum + (item.subtotal ? item.subtotal() : item.price),
        0
    );
    console.log(`🛒 Total do carrinho: R$ ${total.toFixed(2)}`);
    return total;
}

async function deleteItem(userCart, name) {
    const index = userCart.findIndex((item) => item.name === name);
    
    if (index !== -1) {
        const removed = userCart.splice(index, 1)[0];
        console.log(`❌ Item "${removed.name}" foi removido do carrinho.`);
        return removed;
    } else {
        console.log(`⚠️ Item "${name}" não encontrado no carrinho.`);
        return null;
    }
}

export { addItem, calculateTotal, deleteItem };
