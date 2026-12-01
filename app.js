document.addEventListener("DOMContentLoaded", function() {
  const foods = document.querySelectorAll(".food");
  const descriptions = [
    "モンゴルの伝統的な蒸し餃子です。肉の旨味がたっぷり詰まっています。",
    "野菜とお肉を使った、モンゴルの伝統的なスープです。",
    "モンゴル風の伝統的なゆで肉料理です。"
  ];
  foods.forEach(function(food, index) {
    food.addEventListener("click", function() {
      const name = food.querySelector("h3").textContent;
      alert(
        name + "\n\n" + descriptions[index]
      );
    });
  });
});
