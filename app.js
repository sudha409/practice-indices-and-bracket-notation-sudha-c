//Task 1: Create a Multi‑Dimensional Array (9 books/movies)

const mediaShelf = [
  ["m00", "m01", "m02"],       // Shelf 1
  ["m10", "m11", "m12"],      // Shelf 2
  ["m20", "m21", "m22"]       // Shelf 3
];


//Task 2: Access & Log ALL Elements Using ONLY Bracket Notation + Numbers

console.log(mediaShelf[0][0]);
console.log(mediaShelf[0][1]);
console.log(mediaShelf[0][2]);

console.log(mediaShelf[1][0]);
console.log(mediaShelf[1][1]);
console.log(mediaShelf[1][2]);

console.log(mediaShelf[2][0]);
console.log(mediaShelf[2][1]);
console.log(mediaShelf[2][2]);


//Task 3: Access & Log All Elements Using Variables (row and item)

let row = 0;
let item = 0;
console.log(mediaShelf[row][item]);   // Inception

row = 0; item = 1;
console.log(mediaShelf[row][item]);   // Moana

row = 0; item = 2;
console.log(mediaShelf[row][item]);   // Coco

row = 1; item = 0;
console.log(mediaShelf[row][item]);   // Dune

row = 1; item = 1;
console.log(mediaShelf[row][item]);   // Frozen

row = 1; item = 2;
console.log(mediaShelf[row][item]);   // Interstellar

row = 2; item = 0;
console.log(mediaShelf[row][item]);   // Mulan

row = 2; item = 1;
console.log(mediaShelf[row][item]);   // Up

row = 2; item = 2;
console.log(mediaShelf[row][item]);   // Soul


//Task 4: Loop Through All Items on the SECOND Shelf

for (let i = 0; i < mediaShelf[1].length; i++) {
  console.log(mediaShelf[1][i]);
}