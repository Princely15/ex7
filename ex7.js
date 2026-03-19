const friend = 'Brutus'
const shiftValue = 3;

const alphabet = 'abcdefghijklmnopqrstuvwxyz';

let encryName = ""

for (let i = 0; i < friend.length; i++) {
    const currLetter = friend[i]
    const currIndex = alphabet.indexOf(currLetter.toLowerCase());
    const newIndex = (currIndex + shiftValue) % alphabet.length;
    encryName += alphabet[newIndex].toUpperCase();
}
