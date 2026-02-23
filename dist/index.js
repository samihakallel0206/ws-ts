// =============================================
// 1. TYPES DE BASE
// =============================================
// let firstName: string = "Samir";
// let age: number = 40;
// let hire: boolean = true;
// let all: any = "test de any"; // cas particulier — accepte tout type
// console.log(firstName);
// all = 100;
// all = true;
// // hire = "test"
// console.log(hire)
// =============================================
// 2. UNION TYPES
// =============================================
// let b: string | number;
// b = 5.2;
// b = "hello";
// b = false;
// =============================================
// 3. ARRAYS
// =============================================
// let arrayOne: number[] = [1, 2, 3, 4, 5];
// let arrayTwo: string[] = ["a", "b", "c"];
// let arrayThree: (string | number)[] = [1, 2, 3, "h", "t", "l"];
// let arrayFour: (string | number | number[])[] = [1, 2, "h", [7, 8, 3]];
// let fruits: string[] = ["apple", "orange", "banana", "ananas"];
// for (let i = 0; i < arrayTwo.length; i++) {
//     console.log(arrayTwo[i]?.repeat(2));
// }
// =============================================
// 4. FONCTIONS
// =============================================
// -- Fonction classique avec typage retour
// function add(n1: number, n2: number): number {
//     return n1 + n2;
// }
// console.log(add("abc", 20));
// -- Paramètres par défaut et optionnels
// function displayData(name: string = "Imen", age: number, country?: string): string {
//     return `${name}, ${age}, ${country ?? "non précisé"}`;
// }
// console.log(displayData("Ali", 40, "Tunisia"));
// console.log(displayData(undefined, 10, "Tunisia")); // utilise la valeur par défaut
// console.log(displayData("Ali", 10));    // country optionnel
// -- Rest parameters
// function addAll(...nums: number[]): number {
//     let result = 0;
//         for (let i = 0; i < nums.length; i++) {
//         result += nums[i] ?? 0;
//     }
//     return result;
// }
// console.log(addAll());
// -- Arrow function
// const addArrow = (num1: number, num2: number): number => num1 + num2;
// console.log(addArrow(52, 8));
// =============================================
// 5. TUPLES
// =============================================
// let article: [number, string, boolean] = [11, "Title", false];
// // article.push(100);
// // console.log(article);
// // // -- Tuple readonly (push interdit)
// // let articleReadonly: readonly [number, string, boolean] = [11, "Title", false];
// // articleReadonly.push(200)
// // console.log(articleReadonly)
// // -- Destructuration
// const [id, title, published] = article;
// console.log(id, published);
// =============================================
// 6. VOID & NEVER
// =============================================
// -- void : la fonction ne retourne rien d'utile
function logging(msg) {
    console.log(msg);
}
let user = {
    id: 100,
    userName: "Anis",
    country: "Tunisie",
};
let moi = { x: 20, y: "abc" };
let person = "Homme";
export {};
//# sourceMappingURL=index.js.map