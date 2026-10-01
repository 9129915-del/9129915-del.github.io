$(function () {
  // initialize canvas and context when able to
  canvas = document.getElementById("canvas");
  ctx = canvas.getContext("2d");
  window.addEventListener("load", loadJson);

  function setup() {
    if (firstTimeSetup) {
      halleImage = document.getElementById("player");
      projectileImage = document.getElementById("projectile");
      cannonImage = document.getElementById("cannon");
      $(document).on("keydown", handleKeyDown);
      $(document).on("keyup", handleKeyUp);
      firstTimeSetup = false;
      //start game
      setInterval(main, 1000 / frameRate);
    }

    // Create walls - do not delete or modify this code
    createPlatform(-50, -50, canvas.width + 100, 50); // top wall
    createPlatform(
      -50,
      canvas.height - 10,
      canvas.width + 100,
      200,
      "rgb(118, 0, 233)",
    ); // bottom wall
    createPlatform(-50, -50, 50, canvas.height + 500); // left wall
    createPlatform(canvas.width, -50, 50, canvas.height + 100); // right wall

    //////////////////////////////////
    // ONLY CHANGE BELOW THIS POINT //
    //////////////////////////////////

    // TODO 1 - Enable the Grid
    // toggleGrid();

    // TODO 2 - Create Platforms
    createPlatform(0, 200, 200, 20, "hotpink");
    createPlatform(200, 200, 100, 20, "hotpink");
    createPlatform(400, 200, 100, 20, "hotpink");
    createPlatform(600, 200, 100, 20, "hotpink");
    createPlatform(800, 200, 100, 20, "hotpink");
    createPlatform(1000, 200, 100, 20, "hotpink");
    createPlatform(1200, 200, 100, 20, "hotpink");
    createPlatform(1300, 325, 100, 175, "red");
    createPlatform(100, 400, 200, 100, "red");
    createPlatform(0, 220, 1200, 30, "hotpink");
    createPlatform(0, 700, 1400, 50, "purple");
    createPlatform(250, 500, 1200, 10, "purple");
    createPlatform(100, 580, 150, 20, "purple");
    createPlatform(350, 580, 100, 20, "purple");
    createPlatform(550, 580, 100, 20, "purple");

    // Walls
    createPlatform(150, 100, 20, 100, "hotpink");
    createPlatform(100, 400, 20, 100, "red");
    createPlatform(1200, 200, 20, 50, "hotpink");
    createPlatform(390, 400, 20, 100, "red");
    createPlatform(590, 400, 20, 100, "red");
    createPlatform(790, 400, 20, 100, "red");
    createPlatform(990, 400, 20, 100, "red");
    createPlatform(1190, 400, 20, 100, "red");
    createPlatform(100, 500, 150, 100, "purple");
    createPlatform(230, 500, 20, 100, "purple");
    createPlatform(350, 500, 100, 100, "purple");
    createPlatform(550, 500, 100, 100, "purple");
    createPlatform(430, 500, 20, 100, "purple");
    createPlatform(630, 500, 20, 100, "purple");
    createPlatform(750, 500, 100, 100, "purple");
    createPlatform(830, 500, 20, 100, "purple");
    createPlatform(950, 500, 100, 100, "purple");
    createPlatform(1030, 500, 20, 100, "purple");

    // Half platforms
    createPlatform(350, 480, 50, 20, "red");
    createPlatform(400, 480, 50, 20, "red");
    createPlatform(550, 480, 50, 20, "red");
    createPlatform(600, 480, 50, 20, "red");
    createPlatform(750, 480, 50, 20, "red");
    createPlatform(800, 480, 50, 20, "red");
    createPlatform(950, 480, 50, 20, "red");
    createPlatform(1000, 480, 50, 20, "red");
    createPlatform(1150, 480, 50, 20, "red");
    createPlatform(1200, 480, 50, 20, "red");
    createPlatform(310, 595, 40, 5, "purple");
    createPlatform(510, 595, 40, 5, "purple");
    createPlatform(710, 595, 40, 5, "purple");
    createPlatform(910, 595, 40, 5, "purple");
    createPlatform(1110, 595, 400, 5, "purple");

    // TODO 3 - Create Collectables
    createCollectable("steve", 200, 350, 0.5, 0.7);
    createCollectable("steve", 1350, 275, 0.5, 0.7);
    createCollectable("steve", 1350, 550, 0.5, 0.7);

    // TODO 4 - Create Cannons

    // Cannons from the right
    createCannon("right", 200, 2000);
    createCannon("right", 700, 2000);
    createCannon("right", 565, 500);

    // cannons from the left

    // Cannons on the top
    createCannon("top", 460, 2000);
    createCannon("top", 660, 2000);
    createCannon("top", 860, 2000);
    createCannon("top", 1060, 2000);
    createCannon("top", 1260, 2000);

    //////////////////////////////////
    // ONLY CHANGE ABOVE THIS POINT //
    //////////////////////////////////
  }

  registerSetup(setup);
});
