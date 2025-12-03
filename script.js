// On attend que toute la page soit chargée avant de lancer le code
document.addEventListener("DOMContentLoaded", function () {
  // ============================
  // 1) FONCTION : METTRE À JOUR LE TOTAL DU PANIER
  // ============================
  function updateTotalPrice() {
    var total = 0;

    // On récupère tous les produits encore présents
    var productCards = document.querySelectorAll(".list-products .card");

    productCards.forEach(function (card) {
      // Prix unitaire : texte du h4.unit-price (ex: "100 $")
      var unitPriceElement = card.querySelector(".unit-price");
      // Quantité : texte du span.quantity
      var quantityElement = card.querySelector(".quantity");

      if (unitPriceElement && quantityElement) {
        // parseFloat("100 $") -> 100
        var unitPrice = parseFloat(unitPriceElement.textContent);
        var quantity = parseInt(quantityElement.textContent);

        if (!isNaN(unitPrice) && !isNaN(quantity)) {
          total += unitPrice * quantity;
        }
      }
    });

    // On affiche le total dans le span .total
    var totalElement = document.querySelector(".total");
    if (totalElement) {
      // On remet le texte comme "230 $"
      totalElement.textContent = total + " $";
    }
  }

  // ============================
  // 2) GESTION DES BOUTONS +, -, POUBELLE, COEUR
  // ============================

  // Tous les boutons + (icône plus)
  var plusButtons = document.querySelectorAll(".fa-plus-circle");
  // Tous les boutons - (icône moins)
  var minusButtons = document.querySelectorAll(".fa-minus-circle");
  // Tous les boutons poubelle
  var trashButtons = document.querySelectorAll(".fa-trash-alt");
  // Tous les coeurs
  var heartButtons = document.querySelectorAll(".fa-heart");

  // ----- BOUTON PLUS -----
  plusButtons.forEach(function (btnPlus) {
    btnPlus.addEventListener("click", function () {
      // On remonte jusqu'à la carte du produit
      var card = btnPlus.closest(".card");
      if (!card) return;

      // On récupère la quantité dans ce produit
      var quantityElement = card.querySelector(".quantity");
      if (!quantityElement) return;

      var quantity = parseInt(quantityElement.textContent);
      if (isNaN(quantity)) {
        quantity = 0;
      }

      // On augmente de 1
      quantity = quantity + 1;
      quantityElement.textContent = quantity;

      // On met à jour le total global
      updateTotalPrice();
    });
  });

  // ----- BOUTON MOINS -----
  minusButtons.forEach(function (btnMinus) {
    btnMinus.addEventListener("click", function () {
      var card = btnMinus.closest(".card");
      if (!card) return;

      var quantityElement = card.querySelector(".quantity");
      if (!quantityElement) return;

      var quantity = parseInt(quantityElement.textContent);
      if (isNaN(quantity)) {
        quantity = 0;
      }

      // On diminue de 1, mais on ne passe pas en dessous de 0
      if (quantity > 0) {
        quantity = quantity - 1;
        quantityElement.textContent = quantity;

        updateTotalPrice();
      }
    });
  });

  // ----- BOUTON POUBELLE (SUPPRIMER PRODUIT) -----
  trashButtons.forEach(function (btnTrash) {
    btnTrash.addEventListener("click", function () {
      // On remonte jusqu'à la carte du produit
      var card = btnTrash.closest(".card");
      if (!card) return;

      // La carte est dans un div.card-body -> on supprime ce parent pour enlever tout le bloc
      var container = card.parentElement; // c'est le .card-body extérieur
      if (container) {
        container.remove();
      }

      // On met à jour le total après suppression
      updateTotalPrice();
    });
  });

  // ----- BOUTON COEUR (LIKE / UNLIKE) -----
  heartButtons.forEach(function (btnHeart) {
    btnHeart.addEventListener("click", function () {
      // Si le coeur est déjà rouge, on le remet en noir
      if (btnHeart.style.color === "red") {
        btnHeart.style.color = "black";
      } else {
        // Sinon on le met en rouge
        btnHeart.style.color = "red";
      }
    });
  });

  // ============================
  // 3) PREMIER CALCUL DU TOTAL AU CHARGEMENT
  // ============================
  updateTotalPrice();
});
