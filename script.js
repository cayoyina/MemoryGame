let distance
let currentLevel
let tutorial = false
let counter = 0
let health = 3
let time = 6
let feedback = "";


const graphPic = document.getElementById("graph");
graphPic.style.display = "none";
const timerHTML = document.getElementById("timerHTML");
timerHTML.style.visibility = "hidden";
const feedbackHTML = document.getElementById("feedback");
// const points = document.getElementById("Ps"); //ich hab noch keine points eingeführt
const imagetargetHTML = document.getElementById("targetImage");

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
    }
};

let numberArray = [
    { value: "1", point: 1, min: 0, max: 10 },
    { value: "2", point: 2, min: 50, max: 80 },
    { value: "3", point: 3, min: 100, max: 130 },
    { value: "4", point: 4, min: 150, max: 170 },
    { value: "5", point: 5, min: 190, max: 210 }
]


let fruitArray = [
    { value: "Banana", point: 1, min: 0, max: 10 },
    { value: "Mango", point: 2, min: 50, max: 80 },
    { value: "Orange", point: 3, min: 100, max: 130 },
    { value: "Peach", point: 4, min: 150, max: 170 },
    { value: "Apple", point: 5, min: 190, max: 210 }
];

let colorArray = [
    { value: "Blue", point: 1, min: 0, max: 10 },
    { value: "Red", point: 2, min: 50, max: 80 },
    { value: "Green", point: 3, min: 100, max: 130 },
    { value: "Pink", point: 4, min: 150, max: 170 },
    { value: "Orange", point: 5, min: 190, max: 210 }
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


    //Graph wird angezeigt am Anfang des Levels
    if (counter < 1) {
        graphPic.style.display = "block"; //show 
        imagetargetHTML.style.display = "none";
        points.style.visibility = "visible";
        timerHTML.style.visibility = "hidden";


        switch (level) {
            case 0: delay = 7000; break;
            case 1: delay = 5000; break;
            case 2: delay = 4000; break;
            case 3: delay = 3000; break;
        }

        setTimeout(() => {
            graphPic.style.display = "none";
            imagetargetHTML.style.display = "block";
            timerHTML.style.visibility = "visible";
            time = 6;
            handleTimer();
        }, delay);


    }
    else {
        graphPic.style.display = "none";
        imagetargetHTML.style.display = "block";
        timerHTML.style.visibility = "visible";
        time = 6
        handleTimer();
    }


    if (time < 0) {
        timerHTML.style.visibility = "hidden";
        handleTimer();
    }


    console.log(health);

    currentLevel = level
    if (level == 0) {
        tutorial = true
    }
    else {
        tutorial = false
    }
    getRandomLetter(currentLevel)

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
            console.log("Geschafft");
            feedback = "Correct!";
            feedbackHTML.textContent = feedback;
            feedbackHTML.style.visibility = "visible";
        }
        else {
            console.log("Schlecht");
            console.log(target);
            feedback = "Wrong!";
            feedbackHTML.textContent = feedback;
            feedbackHTML.style.visibility = "visible";
            health--;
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

        if (tutorial) return;

        counter++;

        if (counter == 3) {
            currentLevel++;
            counter = 0;
            r1 = undefined;
            r2 = undefined;
            r3 = undefined;
        }

        if (health == 0) return;

        setTimeout(() => {
            time = 6;
            startGame(currentLevel);
        }, 5000);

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

