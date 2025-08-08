const pairs = [
  { english: "Scrambled eggs", russian: "яичница" },
  { english: "Poached eggs", russian: "яйцо-пашот" },
  { english: "Boiled eggs", russian: "вареные яйца" },
  { english: "Fried eggs", russian: "глазунья" },
  { english: "Baked potatoes", russian: "печеный картофель" },
  { english: "Roast potatoes", russian: "жареный картофель" },
  { english: "Boiled potatoes", russian: "вареная картошка" },
  { english: "Mashed potatoes", russian: "картофельное пюре" },
  { english: "Pickled vegetables", russian: "маринованные овощи" },
  { english: "Boiled vegetables", russian: "вареные овощи" },
  { english: "Steamed vegetables", russian: "овощи на пару" },
  { english: "Roast chicken", russian: "жареная курица (в духовке)" },
  { english: "Baked chicken", russian: "запеченная курица" },
  { english: "Grilled chicken", russian: "курица на гриле" },
  { english: "Fried chicken", russian: "жареная курица (на сковородке)" },
  { english: "Boiled rice", russian: "вареный рис" },
  { english: "Fried rice", russian: "жареный рис" },
  { english: "Steamed rice", russian: "пропаренный рис" },
  { english: "Baked fish", russian: "рыба, запеченная в духовке" },
  { english: "Grilled fish", russian: "рыба, приготовленная на гриле" },
  { english: "Fried fish", russian: "рыба, поджаренная на сковородке" }
];

let correct = 0;
let total = 0;
let selectedEnglish = null;
let selectedRussian = null;

const correctEl = document.getElementById("correct");
const totalEl = document.getElementById("total");
const englishList = document.getElementById("english-list");
const russianList = document.getElementById("russian-list");
const startBtn = document.getElementById("start-btn");

function startGame() {
  correct = 0;
  total = 0;
  correctEl.textContent = correct;
  totalEl.textContent = total;

  englishList.innerHTML = "";
  russianList.innerHTML = "";

  // Перемешиваем списки
  const shuffledEnglish = [...pairs].sort(() => Math.random() - 0.5);
  const shuffledRussian = [...pairs].sort(() => Math.random() - 0.5);

  shuffledEnglish.forEach(pair => {
    const item = document.createElement("div");
    item.className = "word-item";
    item.textContent = pair.english;
    item.onclick = () => selectEnglish(item, pair.english);
    englishList.appendChild(item);
  });

  shuffledRussian.forEach(pair => {
    const item = document.createElement("div");
    item.className = "word-item";
    item.textContent = pair.russian;
    item.onclick = () => selectRussian(item, pair.russian);
    russianList.appendChild(item);
  });

  startBtn.textContent = "Играть снова";
}

function selectEnglish(item, english) {
  document.querySelectorAll("#english-list .word-item").forEach(el => {
    el.classList.remove("selected");
    el.style.backgroundColor = "";
    el.style.color = "";
  });
  item.classList.add("selected");
  selectedEnglish = english;
  checkMatch();
}

function selectRussian(item, russian) {
  document.querySelectorAll("#russian-list .word-item").forEach(el => {
    el.classList.remove("selected");
    el.style.backgroundColor = "";
    el.style.color = "";
  });
  item.classList.add("selected");
  selectedRussian = russian;
  checkMatch();
}

function checkMatch() {
  if (selectedEnglish && selectedRussian) {
    const correctPair = pairs.find(p => p.english === selectedEnglish && p.russian === selectedRussian);

    const englishItem = [...document.querySelectorAll("#english-list .word-item")].find(el => el.textContent === selectedEnglish);
    const russianItem = [...document.querySelectorAll("#russian-list .word-item")].find(el => el.textContent === selectedRussian);

    if (correctPair) {
      // ✅ Правильно — зелёный
      englishItem.style.backgroundColor = "#4CAF50";
      englishItem.style.color = "white";
      russianItem.style.backgroundColor = "#4CAF50";
      russianItem.style.color = "white";

      setTimeout(() => {
        englishItem.remove();
        russianItem.remove();
        correct++;
        total++;
        correctEl.textContent = correct;
        totalEl.textContent = total;
      }, 800);

    } else {
      // ❌ Неправильно — красный
      englishItem.style.backgroundColor = "#f44336";
      englishItem.style.color = "white";
      russianItem.style.backgroundColor = "#f44336";
      russianItem.style.color = "white";

      setTimeout(() => {
        englishItem.style.backgroundColor = "";
        englishItem.style.color = "";
        russianItem.style.backgroundColor = "";
        russianItem.style.color = "";
        englishItem.classList.remove("selected");
        russianItem.classList.remove("selected");
      }, 800);

      total++;
      totalEl.textContent = total;
    }

    selectedEnglish = null;
    selectedRussian = null;
  }
}

startBtn.addEventListener("click", startGame);