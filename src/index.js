import * as cartServices from "./services/cart.js";
import createItem from "./services/item.js";

const myCart = [];
const myWhishList = [];
const myLixeira = [];

console.log("welcome to your cart");

// Criando itens
const item1 = await createItem("hotwheels ferrari", 20.99, 1);
const item2 = await createItem("hotwheels lamborghini", 39.99, 3);
// const item3 = await createItem("hotwheels viper", 78.99, 3);

// Adicionando ao carrinho
await cartServices.addItem(myCart, item1);
await cartServices.addItem(myCart, item2);

// Exemplo: deletar item pelo nome
await cartServices.deleteItem(myCart, "hotwheels ferrari");

// // Exemplo: mover para lixeira
// await cartServices.addItem(myLixeira, item3);

console.log("shopee cart TOTAL IS");
await cartServices.calculateTotal(myCart);
