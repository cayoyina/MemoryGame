let distance
let currentLevel
let tutorial = false
let counter = 0
let health = 3
let timeVar = 5
let time = timeVar
let feedback = "";
let points = 0
let levelTime = 2000
let titleTime = 0
let newLevel = false

document.getElementById("Ps").style.display = "none";
document.getElementById("gameOverScore").style.display = "none";

const graphPic = document.getElementById("graph");
graphPic.style.display = "none";
const timerHTML = document.getElementById("timerHTML");
timerHTML.style.visibility = "hidden";
const feedbackHTML = document.getElementById("feedback");
const pointsHTML = document.getElementById("points"); //ich hab noch keine points eingeführt
const imagetargetHTML = document.getElementById("targetImage");
const introHTML = document.getElementById("Ps");
pointsHTML.textContent = "Points: " + points;
const healthHTML = document.getElementById("health");
healthHTML.textContent = "Lifes: " + health
const gameOverScoreHTML = document.getElementById("gameOverScore");
const scoreHTML = document.getElementById("score");
const newLevelHTML = document.getElementById("newLevel");
newLevelHTML.textContent = currentLevel
newLevelHTML.style.visibility = "hidden";

let introImages = [
    document.getElementById("P1"),
    document.getElementById("P2"),
    document.getElementById("P3"),
    document.getElementById("P4"),
    document.getElementById("P5")
];


let images = {
    numbers: {
        "1": "Media/Pictures/one.png",
        "2": "Media/Pictures/two.png",
        "3": "Media/Pictures/three.png",
        "4": "Media/Pictures/four.png",
        "5": "Media/Pictures/five.png"
    },

    fruits: {
        "Banana": "Media/Pictures/banana.png",
        "Mango": "Media/Pictures/mango.png",
        "Orange": "Media/Pictures/orangeFruit.png",
        "Peach": "Media/Pictures/peach.png",
        "Apple": "Media/Pictures/apple.png"
    },

    colors: {
        "Blue": "Media/Pictures/blue.png",
        "Red": "Media/Pictures/red.png",
        "Green": "Media/Pictures/green.png",
        "Pink": "Media/Pictures/pink.png",
        "Orange": "Media/Pictures/orangeColor.png"
    },

    animals: {
        "Bear": "Media/Pictures/bear.png",
        "Bee": "Media/Pictures/bee.png",
        "Snake": "Media/Pictures/snake.png",
        "Crab": "Media/Pictures/crab.png",
        "Cat": "Media/Pictures/cat.png"
    },

    arrows: {
        "diagonal": "Media/Pictures/arrows/diagonal.png",
        "down": "Media/Pictures/arrows/down.png",
        "left": "Media/Pictures/arrows/left.png",
        "right": "Media/Pictures/arrows/right.png",
        "up": "Media/Pictures/arrows/up.png"
    },

    bodyParts: {
        "eye": "Media/Pictures/bodyParts/eye.png",
        "gum": "Media/Pictures/bodyParts/gum.png",
        "nail": "Media/Pictures/bodyParts/nail.png",
        "tongue": "Media/Pictures/bodyParts/tongue.png",
        "tooth": "Media/Pictures/bodyParts/tooth.png"
    },

    harderShapes: {
        "bolt": "Media/Pictures/harderShapes/bolt.png",
        "jewStar": "Media/Pictures/harderShapes/jewStar.png",
        "roundSpeechBubble": "Media/Pictures/harderShapes/roundSpeechBubble.png",
        "squaredSpeechBubble": "Media/Pictures/harderShapes/squaredSpeechBubble.png",
        "twinkleStar": "Media/Pictures/harderShapes/twinkleStar.png"
    },

    hats: {
        "bow": "Media/Pictures/hats/bow.png",
        "catEars": "Media/Pictures/hats/catEars.png",
        "glasses": "Media/Pictures/hats/glasses.png",
        "hat": "Media/Pictures/hats/hat.png",
        "headPhones": "Media/Pictures/hats/headPhones.png"
    },

    movies: {
        "anime": "Media/Pictures/movies/anime.png",
        "horror": "Media/Pictures/movies/horror.png",
        "kids": "Media/Pictures/movies/kids.png",
        "love": "Media/Pictures/movies/love.png",
        "thriller": "Media/Pictures/movies/thriller.png"
    },

    shapes: {
        "arrowdown": "Media/Pictures/shapes/arrowdown.png",
        "circle": "Media/Pictures/shapes/circle.png",
        "square": "Media/Pictures/shapes/square.png",
        "star": "Media/Pictures/shapes/star.png",
        "triangle": "Media/Pictures/shapes/triangle.png"
    }
};

let numberArray = [
    { value: "1", point: 1, min: 600, max: 850 },
    { value: "2", point: 2, min: 1000, max: 1300 },
    { value: "3", point: 3, min: 1500, max: 1800 },
    { value: "4", point: 4, min: 1900, max: 2100 },
    { value: "5", point: 5, min: 2400, max: 4000 }
]

let fruitArray = [
    { value: "Banana", point: 1, min: 600, max: 850 },
    { value: "Mango", point: 2, min: 1000, max: 1300 },
    { value: "Orange", point: 3, min: 1500, max: 1800 },
    { value: "Peach", point: 4, min: 1900, max: 2100 },
    { value: "Apple", point: 5, min: 2400, max: 4000 }
];

let colorArray = [
    { value: "Blue", point: 1, min: 600, max: 850 },
    { value: "Red", point: 2, min: 1000, max: 1300 },
    { value: "Green", point: 3, min: 1500, max: 1800 },
    { value: "Pink", point: 4, min: 1900, max: 2100 },
    { value: "Orange", point: 5, min: 2400, max: 4000 }
];

let animalArray = [
    { value: "Bear", point: 1, min: 600, max: 850 },
    { value: "Bee", point: 2, min: 1000, max: 1300 },
    { value: "Snake", point: 3, min: 1500, max: 1800 },
    { value: "Crab", point: 4, min: 1900, max: 2100 },
    { value: "Cat", point: 5, min: 2400, max: 4000 }
];

let arrowArray = [
    { value: "diagonal", point: 1, min: 600, max: 850 },
    { value: "down", point: 2, min: 1000, max: 1300 },
    { value: "left", point: 3, min: 1500, max: 1800 },
    { value: "right", point: 4, min: 1900, max: 2100 },
    { value: "up", point: 5, min: 2400, max: 4000 }
];

let bodyPartsArray = [
    { value: "eye", point: 1, min: 600, max: 850 },
    { value: "gum", point: 2, min: 1000, max: 1300 },
    { value: "nail", point: 3, min: 1500, max: 1800 },
    { value: "tongue", point: 4, min: 1900, max: 2100 },
    { value: "tooth", point: 5, min: 2400, max: 4000 }
];

let harderShapesArray = [
    { value: "bolt", point: 1, min: 600, max: 850 },
    { value: "jewStar", point: 2, min: 1000, max: 1300 },
    { value: "roundSpeechBubble", point: 3, min: 1500, max: 1800 },
    { value: "squaredSpeechBubble", point: 4, min: 1900, max: 2100 },
    { value: "twinkleStar", point: 5, min: 2400, max: 4000 }
];

let hatsArray = [
    { value: "bow", point: 1, min: 600, max: 850 },
    { value: "catEars", point: 2, min: 1000, max: 1300 },
    { value: "glasses", point: 3, min: 1500, max: 1800 },
    { value: "hat", point: 4, min: 1900, max: 2100 },
    { value: "headPhones", point: 5, min: 2400, max: 4000 }
];

let moviesArray = [
    { value: "anime", point: 1, min: 600, max: 850 },
    { value: "horror", point: 2, min: 1000, max: 1300 },
    { value: "kids", point: 3, min: 1500, max: 1800 },
    { value: "love", point: 4, min: 1900, max: 2100 },
    { value: "thriller", point: 5, min: 2400, max: 4000 }
];

let shapesArray = [
    { value: "arrowdown", point: 1, min: 600, max: 850 },
    { value: "circle", point: 2, min: 1000, max: 1300 },
    { value: "square", point: 3, min: 1500, max: 1800 },
    { value: "star", point: 4, min: 1900, max: 2100 },
    { value: "triangle", point: 5, min: 2400, max: 4000 }
];



let values = null
let tutorialValues = null
let currentArray;
function randomizeValues(level) {


    switch (level) {
        case 0:
            currentArray = numberArray;
            break;

        case 1:
            currentArray = fruitArray;
            break;

        case 2:
            currentArray = colorArray;
            break;

        case 3:
            currentArray = animalArray;
            break;

        case 4:
            currentArray = bodyPartsArray;
            break;

        case 5:
            currentArray = arrowArray;
            break;

        case 6:
            currentArray = shapesArray;
            break;

        case 7:
            currentArray = hatsArray;
            break;

        case 8:
            currentArray = moviesArray;
            break;

        case 9:
            currentArray = harderShapesArray;
            break;
    }

    if (!currentArray) return;

    if (tutorial) {
        tutorialValues = currentArray.map(item => item.value);
        return;
    }

    values = currentArray.map(item => item.value);

    if (counter == 0) {
        values.sort(() => Math.random() - 0.5);
    }


    currentArray.forEach((item, i) => {
        item.value = values[i];
    });
}

let target
let r1
let r2
let r3
let r4
let random
let targetHTML = document.getElementById("targetImage");

function getRandomLetter(level) {
    randomizeValues(level)
    random = Math.floor(Math.random() * 5);

    while (random == r1 || random == r2 || random == r3 || random == r4) {
        random = Math.floor(Math.random() * 5);
    }

    switch (level) {
        case 0:
            target = numberArray[random]
            targetHTML.src = images.numbers[target.value];
            break;

        case 1:
            target = fruitArray[random]
            targetHTML.src = images.fruits[target.value];
            break;

        case 2:
            target = colorArray[random]
            targetHTML.src = images.colors[target.value];
            break;

        case 3:
            target = animalArray[random]
            targetHTML.src = images.animals[target.value];
            break;

        case 4:
            target = bodyPartsArray[random]
            targetHTML.src = images.bodyParts[target.value];
            break;

        case 5:
            target = arrowArray[random]
            targetHTML.src = images.arrows[target.value];
            break;

        case 6:
            target = shapesArray[random]
            targetHTML.src = images.shapes[target.value];
            break;

        case 7:
            target = hatsArray[random]
            targetHTML.src = images.hats[target.value];
            break;

        case 8:
            target = moviesArray[random]
            targetHTML.src = images.movies[target.value];
            break;

        case 9:
            target = harderShapesArray[random]
            targetHTML.src = images.harderShapes[target.value];
            break;
    }




    if (tutorial) {
        console.log(currentArray);
        console.log("Stand on: " + tutorialValues[random]);
        imagetargetHTML.style.visibility = "visible";
    }
    else {
        imagetargetHTML.style.visibility = "visible";
        console.log(currentArray);
        console.log("Stand on: " + values[random]);
    }

}



function startGame(level) {
    document.getElementById("gameOverScore").style.display = "none";
    currentLevel = level
    if (level == 0) {
        tutorial = true
    }
    else {
        tutorial = false
    }

    if (newLevel) {
        imagetargetHTML.style.display = "none";
        newLevelHTML.textContent = "Level " + currentLevel
        newLevelHTML.style.visibility = "visible";
        console.log("newLevel");
    }
    setTimeout(() => {
        newLevelHTML.style.visibility = "hidden";
        getRandomLetter(currentLevel)
        //Graph wird angezeigt am Anfang des Levels
        if (counter < 1) {
            graphPic.style.display = "block"; //show 
            document.getElementById("Ps").style.display = "block";
            imagetargetHTML.style.display = "none";
            pointsHTML.style.visibility = "visible";
            timerHTML.style.visibility = "hidden";
            introHTML.style.display = "block";



            let imageList;

            switch (level) {
                case 0: imageList = images.numbers; break;
                case 1: imageList = images.fruits; break;
                case 2: imageList = images.colors; break;
                case 3: imageList = images.animals; break;
                case 4: imageList = images.bodyParts; break;
                case 5: imageList = images.arrows; break;
                case 6: imageList = images.shapes; break;
                case 7: imageList = images.hats; break;
                case 8: imageList = images.movies; break;
                case 9: imageList = images.harderShapes; break;
            }



            currentArray.forEach((item, i) => {
                document.getElementById("P" + i).src = imageList[item.value];
            });


            switch (level) {
                case 0: delay = 7000; break;
                case 1: delay = 5000; break;
                case 2: delay = 4000; break;
                case 3: delay = 3900; break;
                case 4: delay = 3800; break;
                case 5: delay = 3700; break;
                case 6: delay = 3600; break;
                case 7: delay = 3500; break;
                case 8: delay = 3400; break;
                case 9: delay = 3300; break;
            }

            setTimeout(() => {
                graphPic.style.display = "none";
                document.getElementById("Ps").style.display = "none";
                imagetargetHTML.style.display = "block";
                timerHTML.style.visibility = "visible";
                time = timeVar;
                handleTimer();
            }, delay);


        }
        else {
            graphPic.style.display = "none";
            document.getElementById("Ps").style.display = "none";
            imagetargetHTML.style.display = "block";
            timerHTML.style.visibility = "visible";
            time = timeVar
            handleTimer();
        }


        if (time < 0) {
            timerHTML.style.visibility = "hidden";
            handleTimer();
        }


        console.log(health);
    }, titleTime)

}


function handleTimer() {
    feedbackHTML.style.visibility = "hidden";
    document.getElementById("clock").textContent = time;

    time--;
    console.log(time);

    //when timer is done, check if standing correctly
    if (time < 0) {
        timerHTML.style.visibility = "hidden";
        feedbackHTML.style.visibility = "hidden";

        let inRange = distance > target.min && distance < target.max;

        if (inRange) {
            switch (currentLevel) {
                case 1:
                    points++
                    pointsHTML.textContent = "Points: " + points;

                    break;

                case 2:
                    points++
                    points++
                    pointsHTML.textContent = "Points: " + points;
                    break;

                case 3:
                    points++
                    points++
                    points++
                    pointsHTML.textContent = "Points: " + points;
                    break;

                case 4:
                    points++
                    points++
                    points++
                    points++
                    pointsHTML.textContent = "Points: " + points;
                    break;

                case 5:
                    points++
                    points++
                    points++
                    points++
                    points++
                    pointsHTML.textContent = "Points: " + points;
                    break;

                case 6:
                    points++
                    points++
                    points++
                    points++
                    points++
                    points++
                    pointsHTML.textContent = "Points: " + points;
                    break;

                case 7:
                    points++
                    points++
                    points++
                    points++
                    points++
                    points++
                    points++
                    pointsHTML.textContent = "Points: " + points;
                    break;

                case 8:
                    points++
                    points++
                    points++
                    points++
                    points++
                    points++
                    points++
                    points++
                    pointsHTML.textContent = "Points: " + points;
                    break;

                case 9:
                    points++
                    points++
                    points++
                    points++
                    points++
                    points++
                    points++
                    points++
                    points++
                    pointsHTML.textContent = "Points: " + points;
                    break;

            }
            console.log(points);
            console.log("Geschafft");
            feedback = "Correct!";
            feedbackHTML.textContent = feedback;
            feedbackHTML.style.color = "green";
            feedbackHTML.style.visibility = "visible";
        }
        else {
            console.log("Schlecht");
            console.log(target);
            feedback = "Wrong!";
            feedbackHTML.textContent = feedback;
            feedbackHTML.style.color = "red";
            feedbackHTML.style.visibility = "visible";
            health--;
            healthHTML.textContent = "Lifes: " + health
        }

        switch (counter) {
            case 0:
                r1 = random;
                break;

            case 1:
                r2 = random;
                break;

            case 2:
                r3 = random;
                break;

            case 3:
                r4 = random;
                break;
        }


        counter++;

        if (tutorial) {
            if (counter == 3) {
                return;
            }

            setTimeout(() => {
                time = timeVar;
                startGame(currentLevel);
            }, levelTime);

            return;
        }

        if (counter == 3) {
            titleTime = 4000
            newLevel = true;
            currentLevel++;
            counter = 0;
            r1 = undefined;
            r2 = undefined;
            r3 = undefined;
        } else {
            newLevel = false;
            titleTime = 0
        }

        if (health == 0) {
            gameOverScoreHTML.style.display = "flex";
            scoreHTML.innerText = points;
            console.log(gameOverScoreHTML);
            return;
        }

        if (currentLevel > 9) {
            imagetargetHTML.style.display = "none";
            feedbackHTML.textContent = "WELL DONE!";
            feedbackHTML.style.color = "green";
            feedbackHTML.style.visibility = "visible";
            return;
        }




        setTimeout(() => {
            time = timeVar;
            startGame(currentLevel);
        }, levelTime);

        return;
    }

    setTimeout(handleTimer, 1000);
}


async function connectArduino() {

    const port = await navigator.serial.requestPort();
    await port.open({ baudRate: 9600 });

    const decoder = new TextDecoderStream();

    port.readable.pipeTo(decoder.writable);

    const reader = decoder.readable.getReader();

    let buffer = "";

    while (true) {

        const { value, done } = await reader.read();

        if (done) break;

        buffer += value;

        const lines = buffer.split("\n");

        buffer = lines.pop();

        for (const line of lines) {

            distance = Number(line.trim());

            if (Number.isNaN(distance)) continue;

            // console.log(distance);

            document.getElementById("distance").textContent = distance;
        }
    }
}



// const img2 = document.createElement("img");
// const img = document.createElement("img");

// const img1 = document.getElementById("pistoleL");
// const img2 = document.getElementById("pistoleR");

// image.style.display = "none";
// image.style.display = "block";

