let river = [];
let lastRoll = [];

function rollDice() {
    const lakeSize = parseInt(document.getElementById('lakeSize').value);
    const rank = parseInt(document.getElementById('rank').value);
    const dice = [];
    for (let i = 0; i < lakeSize; i++) {
        dice.push(Math.floor(Math.random() * 10)); // 0-9
    }
    lastRoll = dice;

    displayDice(dice);
    const sets = calculateSets(dice);
    displaySets(sets);
    displayRiver(rank);
}

function displayDice(dice) {
    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = '<h2>Dice Rolled:</h2>';
    dice.forEach(d => {
        resultsDiv.innerHTML += `<span class="die">${d}</span>`;
    });
    resultsDiv.innerHTML += `<br><button onclick="floatDie()">Float Die to River</button>`;
}

function calculateSets(dice) {
    const counts = {};
    dice.forEach(d => {
        counts[d] = (counts[d] || 0) + 1;
    });

    const sets = [];
    for (let num in counts) {
        sets.push({ num: parseInt(num), count: counts[num], value: counts[num] * 10 + parseInt(num) });
    }

    sets.sort((a, b) => b.value - a.value);
    return sets;
}

function displaySets(sets) {
    const setsDiv = document.getElementById('sets');
    setsDiv.innerHTML = '<h2>Sets:</h2>';
    sets.forEach((s, index) => {
        setsDiv.innerHTML += `<div>${s.count}x${s.num} → ${s.value} ${index === 0 ? '(Highest)' : ''}</div>`;
    });
}

function displayRiver(rank) {
    const riverDiv = document.getElementById('river');
    riverDiv.innerHTML = '<h2>River:</h2>';
    for (let i = 0; i < rank; i++) {
        riverDiv.innerHTML += `<span class="die">${river[i] !== undefined ? river[i] : '-'}</span>`;
    }
    riverDiv.innerHTML += `<br>
        <button onclick="flowDie()">Flow Die</button>
        <button onclick="floodDie()">Flood Die</button>`;
}

function floatDie() {
    if (lastRoll.length === 0) return alert("Roll first!");
    const die = lastRoll.pop();
    if (river.includes(undefined) || river.length < parseInt(document.getElementById('rank').value)) {
        river.push(die);
        displayRiver(parseInt(document.getElementById('rank').value));
    } else {
        alert("River is full!");
    }
}

function flowDie() {
    if (river.length === 0) return alert("River is empty!");
    const die = river.pop();
    lastRoll.push(die);
    alert(`Flowed ${die} into next roll!`);
}

function floodDie() {
    if (river.length === 0) return alert("River is empty!");
    const die = river.pop();
    alert(`Flooded ${die} for special effect!`);
    displayRiver(parseInt(document.getElementById('rank').value));
}
