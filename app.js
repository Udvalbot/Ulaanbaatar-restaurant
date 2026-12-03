document.addEventListener("DOMContentLoaded", function () {
  const menu = [
    {
      name: "ボーズ（蒸し餃子）",
      image: "buuz.jpg",
      category: "light",
      price: "価格は店舗でご確認ください",
      description:
        "モンゴルの伝統的な蒸し餃子です。肉の旨味がたっぷり詰まっています。"
    },
    {
      name: "ホイツァイ",
      image: "hoitsai.jpg",
      category: "soup",
      price: "価格は店舗でご確認ください",
      description:
        "野菜とお肉を使った、モンゴルの伝統的なスープです。"
    },
    {
      name: "チャンサンマハ",
      image: "chansanmah.jpg",
      category: "meat",
      price: "価格は店舗でご確認ください",
      description:
        "お肉をシンプルにゆでたモンゴルの伝統料理です。"
    }
  ];
  const foodList = document.getElementById("food-list");
  const modal = document.getElementById("modal");
  function showMenu(category) {
    foodList.innerHTML = "";
    menu.forEach(function (food) {
      if (category !== "all" &&
          food.category !== category) {
        return;
      }
      const card = document.createElement("button");
      card.className = "food-card";
      card.type = "button";
      card.innerHTML = `
        <img src="${food.image}" alt="${food.name}">
        <div class="food-info">
          <h3>${food.name}</h3>
          <p>${food.description}</p>
          <span class="detail-text">詳しく見る →</span>
        </div>
      `;
      card.addEventListener("click", function () {
        openModal(food);
      });
      foodList.appendChild(card);
    });
  }
  showMenu("all");
  const categories =
    document.querySelectorAll(".category");
  categories.forEach(function (button) {
    button.addEventListener("click", function () {
      categories.forEach(function (item) {
        item.classList.remove("active");
      });
      button.classList.add("active");
      showMenu(button.dataset.category);
    });
  });
  function openModal(food) {
    const modalImage =
      document.getElementById("modal-image");
    modalImage.src = food.image;
    modalImage.alt = food.name;
    document.getElementById("modal-name")
      .textContent = food.name;
    document.getElementById("modal-description")
      .textContent = food.description;
    document.getElementById("modal-price")
      .textContent = food.price;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }
  document.getElementById("close-modal")
    .addEventListener("click", closeModal);
  modal.addEventListener("click", function (event) {
    if (event.target === modal) {
      closeModal();
    }
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeModal();
    }
  });
  document.getElementById("modal-reserve")
    .addEventListener("click", function () {
      closeModal();
      location.hash = "reservation";
    });
  const navLinks =
    document.querySelectorAll(".nav-link");
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.forEach(function (item) {
        item.classList.remove("active");
      });
      link.classList.add("active");
    });
  });
  const today = new Date();
  const localDate =
    today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0") + "-" +
    String(today.getDate()).padStart(2, "0");
  document.getElementById("date").min = localDate;
  document.getElementById("reservation-form")
    .addEventListener("submit", function (event) {
      event.preventDefault();
      const name =
        document.getElementById("customer-name").value;
      const date =
        document.getElementById("date").value;
      const time =
        document.getElementById("time").value;
      const people =
        document.getElementById("people").value;
      alert(
        "ご予約内容の確認\n\n" +
        "お名前：" + name + " 様\n" +
        "ご希望日：" + date + "\n" +
        "ご希望時間：" + time + "\n" +
        "人数：" + people + "\n\n" +
        "※ デモ機能です。予約は送信されません。"
      );
    });
  if ("serviceWorker" in navigator &&
      location.protocol !== "file:") {
    navigator.serviceWorker
      .register("sw.js")
      .catch(function (error) {
        console.log(error);
      });
  }
});
