$(document).ready(function () {
  // 1. 行動菜單切換
  $("#mobile-menu-btn").click(function () {
    $("#mobile-menu").slideToggle(200);
  });

  $(".mobile-link").click(function () {
    $("#mobile-menu").slideUp(200);
  });

  // 2. 錨點平滑滾動
  $('a[href^="#"]').on("click", function (event) {
    var target = $(this.getAttribute("href"));
    if (target.length) {
      event.preventDefault();
      $("html, body")
        .stop()
        .animate(
          {
            scrollTop: target.offset().top - 80, // offset for fixed header
          },
          800,
          "swing",
        );
    }
  });

  // 3. 頭部玻璃態效果滾動
  $(window).scroll(function () {
    if ($(window).scrollTop() > 50) {
      $("nav").addClass("shadow-md");
    } else {
      $("nav").removeClass("shadow-md");
    }
  });

  // 4. 英雄交通動畫系統 (AEO/UI requirement)
  const roadSystem = $("#road-system");

  // 可靠的透明車 SVG (securely simulating PNG requirements without external dependencies)
  const carSVGLeft = `public/img/porsche-right.png`;
  const carSVGRight = `public/img/porsche-right.png`;
  function spawnVehicle() {
    // Determine logic
    const isLeftToRight = Math.random() > 0.5;
    const src = isLeftToRight ? carSVGLeft : carSVGRight;

    // Determine lane (depth): Lower bottom = higher z-index (foreground)
    const laneOffsets = [20, 50]; // px from bottom
    const lane = laneOffsets[Math.floor(Math.random() * laneOffsets.length)];
    const zIndex = 100 - lane; // Foreground has higher z

    // Speed calculation
    const duration = Math.random() * 4 + 6; // 6s to 10s

    // Create vehicle DOM
    const $vehicle = $("<img>", {
      src: src,
      class: "vehicle",
    }).css({
      bottom: lane + "px",
      zIndex: zIndex,
      width: "150px",
      animation: `${isLeftToRight ? "drive-lr" : "drive-rl"} ${duration}s linear forwards`,
    });

    roadSystem.append($vehicle);

    // Robust cleanup via animationend event
    $vehicle.on("animationend", function () {
      $(this).remove();
    });
  }

  // 啟動交通迴圈
  setInterval(spawnVehicle, 3500);
  // 產生初始車輛
  setTimeout(spawnVehicle, 50);
  setTimeout(spawnVehicle, 1500);
});
