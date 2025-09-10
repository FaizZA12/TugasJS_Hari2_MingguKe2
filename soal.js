//TUGAS DAY 2 WEEK 2 JAVA SCRIPT (ARRAY)

//Tugas 1 : Inisialisai Ulang Array By Index

// let daftarSantri = ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"];
// console.log(daftarSantri[0]); // Output: Rehan
// console.log(daftarSantri.length); // Output: 5

//Tugas 2 : pahami .push()
// let daftarSantri = ["Rehan", "Zidan", "Yusuf", "Fairus",];
// daftarSantri.push("Zaki"); // Menambahkan Zaki di akhir array
// console.log(daftarSantri); // Output: ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"]

//Tugas 3 : pahami .pop()
// let daftarSantri = ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"];
// let santriTerakhir = daftarSantri.pop(); // Menghapus dan mengembalikan Zaki
// console.log(daftarSantri); // Output: ["Rehan", "Zidan", "Yusuf", "Fairus"]
// console.log(santriTerakhir); // Output: "Zaki"

//Tugas 4 : pahami .shift()
// let daftarSantri = ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"];
// let santriPertama = daftarSantri.shift(); // Menghapus dan mengembalikan Rehan
// console.log(daftarSantri); // Output: ["Zidan", "Yusuf", "Fairus", "Zaki"]
// console.log(santriPertama); // Output: "Rehan"

//Tugas 5 : pahami .unshift()
// let daftarSantri = ["Zidan", "Yusuf", "Fairus", "Zaki"];
// daftarSantri.unshift("Rehan"); // Menambahkan Rehan di awal array
// console.log(daftarSantri); // Output: ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"]

//Tugas 6 : pahami .splice()
// let daftarSantri = ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"];
// daftarSantri.splice(2, 1); // Menghapus Yusuf
// console.log(daftarSantri); // Output: ["Rehan", "Zidan", "Fairus", "Zaki"]

//Tugas 7 : pahami .slice()
// let daftarSantri = ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"];
// let santriBaru = daftarSantri.slice(2, 4); // Mengambil Yusuf dan Fairus
// console.log(daftarSantri); // Output: ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"]
// console.log(santriBaru); // Output: ["Yusuf", "Fairus"]

//Tugas 8 : pahami .map()
// let daftarSantri = ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"];
// let daftarSantriUppercase = daftarSantri.map(function (santri) {
//     return santri.toUpperCase();
// });
// console.log(daftarSantri); // Output: ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"]
// console.log(daftarSantriUppercase); // Output: ["REHAN", "ZIDAN", "YUSUF", "FAIRUS", "ZAKI"]

//Tugas 9 : pahami .forEach()
// let daftarSantri = ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"];
// daftarSantri.forEach(function (santri) {
//     console.log(santri); // Output: Rehan, Zidan, Yusuf, Fairus, Zaki
// });

//Tugas 11 : pahami .indexOf()
// let daftarSantri = ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"];
// let indexYusuf = daftarSantri.indexOf("Yusuf"); // Mengembaliin indeks Yusuf
// console.log(daftarSantri); // Output: ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"]
// console.log(indexYusuf); // Output: 2

//Tugas 11 : pahami .includes()
//  let daftarSantri = ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"];
// let adaYusuf = daftarSantri.includes("Yusuf"); // Meriksa apakah daftarSantri ada Yusuf
// console.log(daftarSantri); // Output: ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"]
// console.log(adaYusuf); // Output: true

//Tugas 12 : pahami .concat()
// let daftarSantri = ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"];
// let daftarSantriBaru = ["Zidan", "Yusuf", "Fairus", "Zaki"];
// let daftarSantriTotal = daftarSantri.concat(daftarSantriBaru); // Menggabungkan daftarSantri dan daftarSantriBaru
// console.log(daftarSantri); // Output: ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"]
// console.log(daftarSantriBaru); // Output: ["Zidan", "Yusuf", "Fairus", "Zaki"]
// console.log(daftarSantriTotal); // Output: ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki", "Zidan", "Yusuf", "Fairus", "Zaki"]


// Tugas 13 : pahami .join()
// let daftarSantri = ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"];
// let daftarSantriString = daftarSantri.join(", "); // Menggabungkan daftarSantri jadi string dengan koma
// console.log(daftarSantri); // Output: ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"]
// console.log(daftarSantriString); // Output: "Rehan, Zidan, Yusuf, Fairus, Zaki"


//Tugas 14 : pahami .reverse()
// let daftarSantri = ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"];
// let daftarSantriBalik = daftarSantri.reverse(); // Membalikkan urutan daftarSantri
// console.log(daftarSantri); // Output: ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"]
// console.log(daftarSantriBalik); // Output: ["Zaki", "Fairus", "Yusuf", "Zidan", "Rehan"]

//Tugas 15 : pahami .sort()
// let daftarSantri = ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"];
// let daftarSantriUrut = daftarSantri.sort(); // Mengurutkan daftarSantri
// console.log(daftarSantri); // Output: ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"]
// console.log(daftarSantriUrut); // Output: ["Fairus", "Rehan", "Zaki", "Zidan", "Yusuf"]

//Tugas 16 : pahami filter()
// let daftarSantri = ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"];
// let daftarSantriUrut = daftarSantri.filter(function(santri) { 
//     return santri.length > 5;
// });
// console.log(daftarSantri); // Output: ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"]
// console.log(daftarSantriUrut); // Output: ["Fairus", "Zaki"]

//Tugas 17 : pahami reduce()
// let daftarSantri = ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"];
// let jumlahSantri = daftarSantri.reduce(function(total, santri) { 
//     return total + santri.length;
// }, 0);
// console.log(daftarSantri); // Output: ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"]
// console.log(jumlahSantri); // Output: 15


//Tugas 18 : pahami find()
// let daftarSantri = ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"];
// let santriPertama = daftarSantri.find(function(santri) { 
//     return santri.length > 5;
// });
// console.log(daftarSantri); // Output: ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"]
// console.log(santriPertama); // Output: "Fairus"

//Tugas 19 : pahami some()
// let daftarSantri = ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"];
// let adaSantri = daftarSantri.some(function(santri) { 
//     return santri.length > 5;
// });
// console.log(daftarSantri); // Output: ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"]
// console.log(adaSantri); // Output: true

//Tugas 20 : pahami every()
// let daftarSantri = ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"];
// let semuaSantri = daftarSantri.every(function(santri) { 
//     return santri.length > 5;
// });
// console.log(daftarSantri); // Output: ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"]
// console.log(semuaSantri); // Output: false

//Tugas 21 : pahami findIndex()
// let daftarSantri = ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"];
// let indexSantri = daftarSantri.findIndex(function(santri) { 
//     return santri.length > 5;
// });
// console.log(daftarSantri); // Output: ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"]
// console.log(indexSantri); // Output: 3

//Tugas 22 : pahami flat()
// let daftarSantri = ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"];
// let daftarSantriFlat = daftarSantri.flat();
// console.log(daftarSantri); // Output: ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"]
// console.log(daftarSantriFlat); // Output: ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"]

//Tugas 23 : pahami .flatmap()
// let daftarSantri = ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"];
// let daftarSantriFlat = daftarSantri.flatMap(function(santri) { 
//     return santri.split("");
// });
// console.log(daftarSantri); // Output: ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"]
// console.log(daftarSantriFlat); // Output: ["R", "e", "h", "a", "n", "Z", "i", "d", "a", "n", "Y", "u", "s", "u", "f", "F", "a", "i", "r", "u", "s", "Z", "a", "k", "i"]

//Tugas 24 : pahami spread [...buah, ...sayur,]
// let buah = ["apel", "jeruk", "mangga"];
// let sayur = ["tomat", "bayam", "kangkung"];
// let buahDanSayur = [...buah, ...sayur]; //titik tiga digunakan untuk menggabungkan array 
// console.log(buah); // Output: ["apel", "jeruk", "mangga"]
// console.log(sayur); // Output: ["tomat", "bayam", "kangkung"]
// console.log(buahDanSayur); // Output: ["apel", "jeruk", "mangga", "tomat", "bayam", "kangkung"]

//Tugas 25 : pahami destructuring
let santri = ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"];
let [santri1, santri2, santri3] = santri; // destructuring array
console.log(santri); // Output: ["Rehan", "Zidan", "Yusuf", "Fairus", "Zaki"]
console.log(santri1); // Output: "Rehan"
console.log(santri2); // Output: "Zidan"
console.log(santri3); // Output: "Yusuf"