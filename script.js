const words = [
	{
		word: "pikachu",
		image: "./assets/pikachu.jpg"
	},
	{
		word: "shinchan",
		image: "./assets/shinchan.jpg"
	},
	{
		word: "doraemon",
		image: "./assets/doraemon.jpg"
	},
	{
		word: "luffy",
		image: "./assets/luffy.jpg"
	}
];

// generating a random string from the word array
function shuffleString(str) {
	let arr = str.split("");
	// swap the currentIndex and the random index
	for (let i = arr.length - 1; i > 0; i--) {
		let j = Math.floor(Math.random() * (i + 1));
		[arr[i], arr[j]] = [arr[j], arr[i]];
	}
	// if the string is already shuffled, shuffle it again
	if (arr.join("") === str && str.length > 1) {
		return shuffleString(str);
	}
	return arr.join("");
}

let currentIndex = 0;
let wrongCount = 0;

// add a function to show the word in the scrambled form
function showWord() {
	document.getElementById("scrambledWord").innerHTML = shuffleString(words[currentIndex].word);
}

// if the user guesses the word correctly, show the image. if not, show the wrong answer message
function checkAnswer() {
	const userAnswer = document.getElementById( "guessInput" ).value.toLowerCase();
	const gameBox = document.querySelector(".game-box");
	
	if (userAnswer === words[currentIndex].word) {
		wrongCount = 0;
		document.getElementById("counter").innerHTML = "Wrong attempts: " + wrongCount;
		document.getElementById("result").innerHTML = "Correct! Well Done!";
		document.getElementById("result").style.color = "green";
		
		// add src attribute to the image
		document.getElementById("wordImage").src = words[currentIndex].image;
		// display: none -> block
		document.getElementById("wordImage").style.display = "block";
	} else {
		wrongCount++;
		document.getElementById("counter").innerHTML = "Wrong attempts: " + wrongCount;
		
		const insults = [
			"Wrong! Try Again!",
			"Are you serious? Think again!",
			"Even Luffy is smarter than you...",
			"Should you go back to kindergarten?",
			"Last chance, don't embarrass yourself!"
		];
		
		document.getElementById("result").innerHTML = insults[wrongCount - 1] || "Well, you're hopeless...";
		document.getElementById("result").style.color = "red";
		
		if (wrongCount >= 2) {
			document.getElementById("wordImage").src = "./assets/error.jpg";
			document.getElementById("wordImage").style.display = "block";
		} else {
			document.getElementById("wordImage").style.display = "none";
		}
		
		if (wrongCount === 5) {
			alert("Game Over! The correct answer was: " + words[currentIndex].word);
			newWord();
		}
	}
}

function newWord() {
	currentIndex = Math.floor(Math.random() * words.length);
	wrongCount = 0;
	document.getElementById("counter").innerHTML = "Wrong attempts: " + wrongCount;
	
	showWord();
	document.getElementById("guessInput").value = "";
	document.getElementById("result").innerHTML = "";
	document.getElementById("wordImage").style.display = "none";
}

window.onload = function () {
	showWord();
};

