// ---------- Pages ----------
function showPage(id) {
    document.querySelector(".page.active").classList.remove("active");
    document.getElementById(id).classList.add("active");
}

// ---------- Floating Hearts ----------
function createHeart() {
    const heart = document.createElement("span");
    heart.innerHTML = ["🥳", "🤩", "💕", "💗", "🥰","❤️‍🔥"][Math.floor(Math.random() * 6)];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (5 + Math.random() * 5) + "s";
    heart.style.fontSize = (20 + Math.random() * 20) + "px";

    document.getElementById("hearts").appendChild(heart);

    setTimeout(() => heart.remove(), 10000);
}

setInterval(createHeart, 400);

// ---------- Agree ----------
function agree() {
    if (!document.getElementById("check").checked) {
        alert("😊 Please check the promise first!");
        return;
    }
    showPage("memory");
}

// ---------- Memories ----------
const memories = [
    
    {
        image: "photo1.jpeg",
        text: "First One 🤌"
    },
    {
        image: " photo2.jpeg",
        text: "Every smile with you is priceless 💕"
    },
    {
        image: "photo3.jpeg",
        text: "One of my favorite days 💖"
    },
    {
        image: "photo4.jpeg",
        text: "I'll always cherish this moment ☺️"
    },
    {
        image: "photo5.jpeg",
        text: "One of my fav 📸"
    },
    {
        image: "photo6.jpeg",
        text: "🤩🫣😂💀"
    }
];

let memoryIndex = 0;

function nextMemory() {

    memoryIndex++;

    if(memoryIndex < memories.length){

        document.getElementById("photo").src =
        memories[memoryIndex].image;

        document.getElementById("caption").innerHTML =
        memories[memoryIndex].text;

    }else{

        showPage("quotes");

    }

}

// ---------- Quotes ----------

const quotes = [

"On this special day",
" May you be gifted with life's biggest joys and never-ending bliss.",
" Remember, you are capable of achieving anything you put your mind to",
"Happy Birthday to the most amazing person 🎂"

];

let quoteIndex = 0;

function nextQuote(){

quoteIndex++;

if(quoteIndex < quotes.length){

document.getElementById("quoteBox").innerHTML =
quotes[quoteIndex];

}else{

showPage("letter");
typeLetter();

}

}

// ---------- Typing Letter ----------

const letter = `

Happy Birthday Miss

I hope today brings you lots of happiness,
countless smiles,
and beautiful memories.

Thank you for being such a wonderful person.

May all your dreams come true.

Happy Birthday once again miss!

💗

`;

let i = 0;

function typeLetter(){

document.getElementById("typing").innerHTML = "";

i = 0;

let timer = setInterval(function(){

document.getElementById("typing").innerHTML += letter.charAt(i);

i++;

if(i >= letter.length){

clearInterval(timer);

}

},40);

}

// ---------- Gift ----------

function openGift(){

showPage("cake");

}

// ---------- Celebration ----------

function celebrate(){

showPage("final");

createConfetti();

alert("🎉 Happy Birthday To You Miss 😎");

}

// ---------- Confetti ----------

function createConfetti(){

const box = document.getElementById("confetti");

for(let i=0;i<200;i++){

let div = document.createElement("div");

div.className = "confetti";

div.style.left = Math.random()*100 + "%";

div.style.top = Math.random()*100 + "px";

div.style.background =
`hsl(${Math.random()*360},100%,60%)`;

div.style.animationDelay =
Math.random()*3 + "s";

box.appendChild(div);

}

}