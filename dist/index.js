"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_readline_1 = __importDefault(require("node:readline"));
const rl = node_readline_1.default.createInterface({
    input: process.stdin,
    output: process.stdout,
});
function separator(char = "-") {
    const width = process.stdout.columns || 40; // fallback if unknown
    return char.repeat(width);
}
function ask(rl, prompt) {
    return new Promise((resolve) => rl.question(prompt + " Ditt svar: ", resolve));
}
// FUNKTION FÖR ATT VARA CHILL
function levenshtein(a, b) {
    const matrix = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => 0));
    for (let i = 0; i <= a.length; i++)
        matrix[i][0] = i;
    for (let j = 0; j <= b.length; j++)
        matrix[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
            const cost = a[i - 1] === b[j - 1] ? 0 : 1;
            matrix[i][j] = Math.min(matrix[i - 1][j] + 1, // deletion
            matrix[i][j - 1] + 1, // insertion
            matrix[i - 1][j - 1] + cost // substitution
            );
        }
    }
    return matrix[a.length][b.length];
}
let points = 0;
const quiz = [
    {
        question: "Hur många tidszoner finns i Ryssland?",
        answer: "11",
    },
    {
        question: "Vad är Japans nationalblomma?",
        answer: "Körsbärsblomma",
    },
    {
        question: "Hur många ränder finns på USAs flagga?",
        answer: "13",
    },
    {
        question: "Vilket är Australiens nationaldjur?",
        answer: "Röd jättekänguru",
    },
    {
        question: "Hur många dagar tar det för jorden att snurra runt solen?",
        answer: "365",
    },
    {
        question: "Vilket av följande imperier hade inget skriftspråk: Inkariket, Aztekerriket, Forntida Egypten eller Romarriket?",
        answer: "Inkariket",
    },
    {
        question: "Vad hette den turkiska staden Istanbul fram till 1923?",
        answer: "Konstantinopel",
    },
];
const coolMessages = [
    "Snyggt jobbat!",
    "Bra där!",
    "Snillet snackar!!",
    "Nobelpriset nästa!",
    "Du är helt klart en forskare i ämnet!",
    "Är du professor på KTH eller?",
    "Sjukt lätt fråga, eller hur?",
    "Vill du ta över min roll som quiz master?",
];
const getCorrectMessage = () => {
    const correctMessage = coolMessages[Math.floor(Math.random() * coolMessages.length)];
    return correctMessage;
};
const coolLine = [
    "Ok.",
    "Japp. ",
    "Vi går vidare!",
    "Klockan tickar!",
    "Vi har inte hela kvällen",
];
const drygKommentar = [
    " men du får gärna hålla räkningen själv",
    ".",
    " om någon blir imponerad av den lilla siffran.",
    ".",
    " haha",
];
function getRandomLine() {
    return coolLine[Math.floor(Math.random() * coolLine.length)];
}
function getRandomDrygKommentar() {
    return drygKommentar[Math.floor(Math.random() * drygKommentar.length)];
}
const wrongMessage = "Helt fel.";
function checkAnswer(answer, userAnswer) {
    const correct = answer.toLowerCase().trim();
    const given = userAnswer.toLowerCase().trim();
    if (correct === given)
        return true;
    const distance = levenshtein(correct, given);
    return distance <= 2;
}
async function main() {
    console.log("Välkommen till frågesporten");
    console.log(separator() + "\n");
    for (const quizItem of quiz) {
        const userAnswer = await ask(rl, quizItem.question);
        if (checkAnswer(quizItem.answer, userAnswer)) {
            points++;
            console.log("\n" + "Rätt svar!");
            console.log(getCorrectMessage());
        }
        else {
            console.log(wrongMessage +
                " Rätt svar var: " +
                quizItem.answer +
                " och du tappar poäng.");
        }
        console.log(getRandomLine() +
            " Nästa fråga, du är nu uppe i " +
            points +
            " poäng" +
            getRandomDrygKommentar());
        console.log(separator() + "\n");
    }
    console.log("Det där var sista frågan! Du fick totalt " + points + " poäng!");
    console.log(separator());
    rl.close();
}
main();
