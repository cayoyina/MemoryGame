let distance
let currentLevel

let numberArray = [
    { value: "1", point: 1, min: 0, max: 10 },
    { value: "2", point: 2, min: 50, max: 80 },
    { value: "3", point: 3, min: 100, max: 130 },
    { value: "4", point: 4, min: 150, max: 170 }
]


let fruitArray = [
    { value: "Banana", point: 1, min: 0, max: 10 },
    { value: "Mango", point: 2, min: 50, max: 80 },
    { value: "Orange", point: 3, min: 100, max: 130 },
    { value: "Peach", point: 4, min: 150, max: 170 }
];

let colorArray = [
    { value: "Blue", point: 1, min: 0, max: 10 },
    { value: "Red", point: 2, min: 50, max: 80 },
    { value: "Green", point: 3, min: 100, max: 130 },
    { value: "Pink", point: 4, min: 150, max: 170 }
];


let values


function randomizeValues(level) {
    let currentArray
    switch (level) {

        case 1:
            currentArray = fruitArray
            break;

        case 2:
            currentArray = colorArray
            break;
    }

    if (!currentArray) return;


    values = currentArray.map(item => item.value);

    values.sort(() => Math.random() - 0.5);

    currentArray.forEach((item, i) => {
        item.value = values[i];
    });


    console.log(currentArray);

}
let target

function getRandomLetter(level) {
    randomizeValues(level)
    let random = Math.floor(Math.random() * 4);

    switch (level) {
        case 0:
            target = numberArray[random]
            break;

        case 1:
            target = fruitArray[random]
            break;

        case 2:
            target = colorArray[random]
            break;
    }

    if (!values) {
        console.log("Stand on: " + numberArray[random]);
    }
    else {
        console.log("Stand on: " + values[random]);
    }

}

// getRandomLetter()


// function startTutorial(level) {
//     currentLevel = level
// }

let tutorial = false
function startGame(level) {
    currentLevel = level
    if (level == 0) {
        tutorial = true
    }
    else {
        tutorial = false
    }
    getRandomLetter(currentLevel)

    setTimeout(() => {

        target.distanceP =
            distance > target.min && distance < target.max;

        if (target.distanceP) {
            console.log("Geschafft");
        }
        else {
            console.log("Schlecht");
            console.log(target);
        }

        if (tutorial) return;

        currentLevel++
        startGame(currentLevel)


    }, 20000);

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
