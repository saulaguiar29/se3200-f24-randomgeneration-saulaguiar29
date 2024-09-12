console.log("connected");
document.getElementById("generate").addEventListener("click", generateDigimon);
document.getElementById("battle").addEventListener("click", startBattle);
let url = "https://digimon-api.vercel.app/api/digimon";
let digimon1 = null;
let digimon2 = null;
async function fetchDigimonList() {
  let response = await fetch(url);
  return await response.json();
}
async function generateDigimon() {
  const digimonList = await fetchDigimonList();
  digimon1 = getRandomItem(digimonList);
  digimon2 = getRandomItem(digimonList);

  displayDigimon(digimon1, "digimon1", "digimon1Img");
  displayDigimon(digimon2, "digimon2", "digimon2Img");
}
async function startBattle() {
  let winner;
  if (Math.random() > 0.5) {
    winner = digimon1.name;
  } else {
    winner = digimon2.name;
  }
  addResult(`Winner: ${winner}`);
}
function displayDigimon(digimon, digimonId, imageId) {
  let digiElement = document.getElementById(digimonId);
  let imageElement = document.getElementById(imageId);
  digiElement.querySelector("h2").innerText = digimon.name;
  imageElement.src = digimon.img;
  imageElement.alt = digimon.name;
}
function getRandomItem(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function addResult(resultText) {
  let resultList = document.getElementById("results");
  let listItem = document.createElement("li");
  listItem.innerText = resultText;
  resultList.appendChild(listItem);
}

// async function fetchDigimonList() {
//   return fetch(url)
//     .then(function (response) {
//       console.log("response:", response);
//       return response.json();
//     })
//     .then(function (data) {
//       console.log("jsonified data:", data);
//       return data;
//     });
// }
