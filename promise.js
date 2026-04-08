//prerequisite janji

// callback
// function yang akan di jalankan, ketika function parent nya di jalankan. atau sederhananya, function yang di jalankan setelah function lain dijalankan

// callback

// function mesinKopi(olahKopi, bijiKopi, typeAir) {
//   olahKopi(bijiKopi, typeAir);

// olahKopi(bijikopi, typeair)
// }

// kopiMaker(
//   function (bahan1, bahan2) {
//     console.log(`saya menggabungkan ${bahan1} dan ${bahan2} menjadi coffee latte`);
//   },
//   'Robusta',
//   'susu',
// );

// kopiMaker(
//   function (bahan1, bahan2) {
//     console.log(`saya menggabungkan ${bahan1} dan ${bahan2} menjadi Americano`);
//   },
//   'robusta',
//   'air',
// );

// yang harus di hindari ketika menggunakan callback
// jangan sampai memecah callback terlalu dalam, karna kode akan sulit di baca (callback hell / callback pyramid)

// Promise / Janji
// 3 state
// waktu tunggu (Pending)
// janjinya terpenuhi (Resolve / fulfilled)
// janjinya dibatalkan (reject / rejected)

// Javascript itu single thread
// const cuaca = 'cerah';

// function prosesMenunggu() {
//   console.log('ini mulai step 1');

//   new Promise(function (resolve, reject) {
//     setTimeout(function () {
//       if (cuaca === 'mendung') {
//         reject('cuacanya mendung, cancel yah');
//       } else {
//         resolve({
//           status: 'success',
//           message: 'Cuaca Cerah!',
//         });
//       }

//       console.log('ini ditungguin, step 2');
//     }, 2000);
//   })
//     .then(function (responseJanjinya) {
//       console.log('ini akhir, step 3', responseJanjinya);
//     })
//     .catch(function (errorJanjinya) {
//       console.log('janji di batalkan', errorJanjinya);
//     });
// }

// const cuaca = 'cerah';

// async function prosesMenunggu() {
//   try {
//     console.log('ini mulai step 1');

//     const response = await new Promise(function (resolve, reject) {
//       setTimeout(function () {
//         if (cuaca === 'mendung') {
//           reject('cuacanya mendung, cancel yah');
//         } else {
//           resolve({
//             status: 'success',
//             message: 'Cuaca Cerah!',
//           });
//         }

//         console.log('ini ditungguin, step 2');
//       }, 2000);
//     });

//     console.log('step 3', response);
//   } catch (error) {
//     console.log(error);
//   }
// }

// prosesMenunggu();

// // fetching data dari server
// async function getData() {
//   try {
//     // Method pada fetch

//     // secara default fetch menggunakan method "GET"
//     // GET : ini untuk ambil data ke BE.
//     // POST : ini biasanya digunakan untuk mengirim data ke BE, biasanya untuk create
//     // PUT / PATCH : ini biasanya di pake untuk update data di BE.
//     // DELETE: ini untuk delete data di BE

//     const response = await fetch('https://pokeapi.co/api/v2/pokemon/', {
//       method: 'POST',
//       body: { name: 'audy', password: 'password', phoneNumber: '+62555458564' },
//     });
//     const data = await response.json();

//     console.log(data, 'Data');
//     const pokemonContainer = document.getElementById('pokemon');
//     pokemonContainer.innerHTML = data.results[2].name;
//   } catch (error) {
//     console.log(error);
//   }
// }

// getData();

// DOM (Document Object Model)
// Cara javascript mengakses Element HTML yang terhubung

// selector
const themeContainer = document.getElementById('theme');
const divGreetings = document.getElementById('greetings');
const buttonChangeTheme = document.querySelector('#change-theme');

buttonChangeTheme.addEventListener('click', function () {
  themeContainer.className = 'light';
  divGreetings.innerHTML = 'Selamat Datang Audy';
});
