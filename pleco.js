#! /usr/bin/node
const { stdin, stdout } = require('node:process');
const { createInterface } = require('node:readline/promises');

const { init, getCategories } = require('./lib');


async function main() {
    const rl = createInterface(stdin, stdout);

    console.log('Welcome to Pleco, a mini-Catfishing...');
    const titles = await init();

    while(true) {
        const title = titles[Math.floor(Math.random() * titles.length)];

        const categories = await getCategories(title);
        console.log('Categories:\n');
        categories.forEach(category => console.log(category));
        
        const guess = await rl.question('Guess:');
        console.log(`Answer: ${title}, your guess: ${guess}\n`);

        await rl.question('Press Enter\n\n');
    }
}

void main();