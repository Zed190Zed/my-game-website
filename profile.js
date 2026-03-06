function promo() {
    var promo = document.getElementById("promo").value;

    if (promo == "Tigran" || promo == "Artem") {
        document.getElementById("result").innerHTML = "Промокод активирован!";
    } else {
         document.getElementById("result").innerHTML = "Промокод не найден"
    }
}

function promomenu() {
  const promokod = document.getElementById("promokod");
  promokod.classList.toggle("hidden");
}

function castle() {
  var bombs = document.querySelectorAll('.bomb');
  bombs.forEach(function(bomb) {
    bomb.addEventListener('click', function() {
      bomb.style.backgroundColor = 'red';

      window.location.reload();
    });
  });
}

document.addEventListener("DOMContentLoaded", castle);

function green() {
  var game = document.querySelectorAll(".game");
  game.forEach(function(game) {
    game.addEventListener("click", function() {
      game.style.backgroundColor = "green";
    });
  });
}
document.addEventListener('DOMContentLoaded', green);

function castleOn() {
  const castle = document.getElementById("castle");
  castle.classList.toggle("hidden");
}



function playVideo(videoId) {
  const video = document.getElementById(videoId);
  video.play();
}

function playVideo(blackjackid) {
  const video = document.getElementById(blackjackid);
  video.play();
}