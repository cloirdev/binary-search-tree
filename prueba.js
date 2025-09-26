import { Tree } from "./main.js";

const createRandomArray = (size) => {
  const array = [];
  for (let i = 0; i < size; i++) {
    array.push(Math.floor(Math.random() * 100));
  }
  return array;
};

const randomArray = createRandomArray(15);
const tree = Tree(randomArray);

console.log("-----------------------------------------");
console.log("Árbol inicial (balanceado):");
tree.prettyPrint(tree.root);

console.log("-----------------------------------------");
console.log(`¿El árbol está balanceado? ${tree.isBalanced()}`);

console.log("-----------------------------------------");
const printData = (orderName, callback) => {
  const values = [];
  callback((node) => values.push(node.data));
  console.log(`${orderName} Traversal: [${values.join(", ")}]`);
};

printData("Nivel", tree.levelOrderForEach);
printData("Preorden", tree.preOrderForEach);
printData("Inorden", tree.inOrderForEach);
printData("Postorden", tree.postOrderForEach);

console.log("-----------------------------------------");
console.log("Desbalanceando el árbol con números > 100...");
tree.insert(101);
tree.insert(150);
tree.insert(120);
tree.prettyPrint(tree.root);

console.log("-----------------------------------------");
console.log(`¿El árbol está balanceado? ${tree.isBalanced()}`);

console.log("-----------------------------------------");
console.log("Rebalanceando el árbol...");
tree.rebalance();

console.log("-----------------------------------------");
console.log(`¿El árbol está balanceado? ${tree.isBalanced()}`);
tree.prettyPrint(tree.root);

console.log("-----------------------------------------");
printData("Nivel", tree.levelOrderForEach);
printData("Preorden", tree.preOrderForEach);
printData("Inorden", tree.inOrderForEach);
printData("Postorden", tree.postOrderForEach);
