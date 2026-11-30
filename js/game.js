// Get the selected level
var levelId = new URLSearchParams(window.location.search).get("level");
var level = LEVELS[0];

for (var i = 0; i < LEVELS.length; i++) {
    if (LEVELS[i].id === levelId) {
        level = LEVELS[i];
    }
}

// Get HTML elements
var stage = document.getElementById("stage");
var cursor = document.getElementById("cursor");
var overlay = document.getElementById("overlay");

// Game variables
var water = START_WATER;
var selectedTool = "soap";
var mouseDown = false;
var gameEnded = false;

var mouseX = 0;
var mouseY = 0;
var lastTime = performance.now();

// Display level information
document.getElementById("pibble").src = level.image;
document.getElementById("name").textContent = level.name;

document.title = "Washing " + level.name;


// CREATE THE STAINS
function createStains() {

    for (var i = 0; i < level.stains; i++) {

        var stain = document.createElement("img");

        stain.className = "stain";

        var randomImage = Math.floor(Math.random() * STAIN_IMAGES.length);

        stain.src = STAIN_IMAGES[randomImage];

        var width = 16 + Math.random() * 8;
        var left = 18 + Math.random() * 64;
        var top = 18 + Math.random() * 64;
        var rotation = Math.random() * 360;

        stain.style.left = left + "%";
        stain.style.top = top + "%";
        stain.style.width = width + "%";
        stain.style.transform = "rotate(" + rotation + "deg)";

        stain.dataset.state = "dirty";

        stage.appendChild(stain);
    }
}

createStains();


// COUNT HOW MANY STAINS ARE LEFT
function countStains() {

    var stains = document.querySelectorAll(".stain:not(.gone)");

    return stains.length;
}


// SELECT SOAP OR WATER
function selectTool(toolName) {

    selectedTool = toolName;

    var buttons = document.querySelectorAll(".tool");

    for (var i = 0; i < buttons.length; i++) {

        if (buttons[i].dataset.tool === toolName) {
            buttons[i].classList.add("on");
        } else {
            buttons[i].classList.remove("on");
        }
    }

    if (toolName === "soap") {
        cursor.textContent = "🧼";
    } else {
        cursor.textContent = "💧";
    }
}


// CONNECT TOOL BUTTONS
var toolButtons = document.querySelectorAll(".tool");

for (var i = 0; i < toolButtons.length; i++) {

    toolButtons[i].onclick = function() {
        selectTool(this.dataset.tool);
    };
}


// MUTE BUTTON
document.getElementById("mute").onclick = function() {

    var muted = GameAudio.toggle();

    if (muted) {
        document.getElementById("mute").textContent = "🔇";
    } else {
        document.getElementById("mute").textContent = "🔊";
    }
};


// APPLY SOAP OR WATER TO STAINS
function cleanStains(x, y) {

    var stains = stage.querySelectorAll(".stain:not(.gone)");

    for (var i = 0; i < stains.length; i++) {

        var stain = stains[i];
        var rectangle = stain.getBoundingClientRect();

        var centerX = rectangle.left + rectangle.width / 2;
        var centerY = rectangle.top + rectangle.height / 2;

        var distanceX = x - centerX;
        var distanceY = y - centerY;

        var distance = Math.sqrt(
            distanceX * distanceX + distanceY * distanceY
        );

        if (distance > rectangle.width * 0.45) {
            continue;
        }

        // Soap makes dirty stains soapy
        if (selectedTool === "soap" && stain.dataset.state === "dirty") {

            stain.dataset.state = "soapy";
            stain.style.opacity = "0.75";

        }

        // Water removes soapy stains
        else if (selectedTool === "water" && stain.dataset.state === "soapy") {

            stain.classList.add("gone");
            stain.dataset.state = "clean";

        }
    }
}


// MOVE THE CURSOR
function moveCursor(event) {

    mouseX = event.clientX;
    mouseY = event.clientY;

    cursor.style.left = mouseX + "px";
    cursor.style.top = mouseY + "px";

    if (mouseDown && !gameEnded) {
        cleanStains(mouseX, mouseY);
    }
}


// STOP USING THE TOOL
function stopCleaning() {

    mouseDown = false;
    cursor.style.display = "none";
}


// MOUSE AND POINTER CONTROLS
stage.addEventListener("pointerdown", function(event) {

    GameAudio.start();

    mouseDown = true;
    cursor.style.display = "block";

    moveCursor(event);
});

stage.addEventListener("pointermove", moveCursor);

window.addEventListener("pointerup", stopCleaning);
window.addEventListener("pointercancel", stopCleaning);


// END THE GAME
function endGame(won) {

    gameEnded = true;

    stopCleaning();

    if (won) {

        document.getElementById("otitle").textContent =
            level.name + " esta feliz!";

        document.getElementById("otext").textContent =
            "Regresando a los pibbles...";

    } else {

        document.getElementById("otitle").textContent =
            "Te vas pa juarez!";

        document.getElementById("otext").textContent =
            "Aun hay manchas. Regresando al selector de nivel...";
    }

    overlay.style.display = "flex";

    setTimeout(function() {
        window.location.href = "levels.html";
    }, 2500);
}


// UPDATE THE GAME
function updateGame(currentTime) {

    var timePassed = (currentTime - lastTime) / 1000;

    lastTime = currentTime;

    if (!gameEnded) {

        // Water decreases while using the water tool
        if (mouseDown && selectedTool === "water") {

            water = water - WATER_PER_SECOND * timePassed;

            if (water < 0) {
                water = 0;
            }

            cleanStains(mouseX, mouseY);
        }

        // Update water bar
        var waterPercentage = (water / START_WATER) * 100;

        document.getElementById("fill").style.width =
            waterPercentage + "%";

        // Change water bar color when water is low
        document.getElementById("bar").classList.toggle("low", water < 1);

        // Display remaining water
        document.getElementById("liters").textContent =
            water.toFixed(1) + " L";

        // Check if the player won or lost
        if (countStains() === 0) {

            endGame(true);

        } else if (water <= 0) {

            endGame(false);
        }
    }

    requestAnimationFrame(updateGame);
}

// START THE GAME LOOP
requestAnimationFrame(updateGame);