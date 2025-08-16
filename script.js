const plusBtn = document.querySelector('.plus')
const minusBtn = document.querySelector('.minus')
const scoreDisplay = document.getElementById('score')
const overlay = document.getElementById('overlay')
const message = document.getElementById('message')
const restartBtn = document.getElementById('restartBtn')
const giftBox = document.getElementById('giftBox')
const gameBox = document.querySelector('.game-box')
const confettiContainer = document.getElementById('confetti-container')

let score = 10
let scoreGoal = 30
let level = 1
let gameRunning = true
let redInterval

// 🔥 Minus tugma harakat
function moveRedButton(speed) {
	clearInterval(redInterval)
	redInterval = setInterval(() => {
		if (!gameRunning) return
		let x = Math.random() * (gameBox.clientWidth - minusBtn.offsetWidth)
		let y = Math.random() * (gameBox.clientHeight - minusBtn.offsetHeight - 60)
		minusBtn.style.left = `${x}px`
		minusBtn.style.top = `${y}px`
	}, speed)
}

// 🔥 Plus tugma
plusBtn.addEventListener('click', () => {
	if (!gameRunning) return
	score++
	scoreDisplay.textContent = score + '$'

	let x = Math.random() * (gameBox.clientWidth - plusBtn.offsetWidth)
	let y = Math.random() * (gameBox.clientHeight - plusBtn.offsetHeight - 60)
	plusBtn.style.left = `${x}px`
	plusBtn.style.top = `${y}px`

	checkWin()
})

// 🔥 Minus tugma
minusBtn.addEventListener('click', () => {
	if (!gameRunning) return
	score--
	scoreDisplay.textContent = score + '$'
	if (score <= 0) gameOver(false)
})

// 🔥 G‘alaba tekshirish
function checkWin() {
	if (score >= scoreGoal) {
		if (level === 1) {
			nextLevel()
		} else {
			gameOver(true)
		}
	}
}

// 🔥 Keyingi bosqich
function nextLevel() {
	gameRunning = false
	clearInterval(redInterval)
	overlay.style.display = 'flex'
	message.innerHTML = '<h2>Qoyil! 🎉</h2><p>Endi keyingi bosqich</p>'

	setTimeout(() => {
		overlay.style.display = 'none'
		level = 2
		scoreGoal = 50
		gameRunning = true
		document.body.style.background = 'linear-gradient(135deg, #ff4d4d, #660000)'
		moveRedButton(700)
	}, 3000)
}

// 🔥 O‘yin tugashi
function gameOver(win) {
	gameRunning = false
	clearInterval(redInterval)
	overlay.style.display = 'flex'
	if (win) {
		message.innerHTML = '<h2>🏆 Siz kuchli o‘yinchisiz!</h2>'
		giftBox.classList.remove('hidden')
	} else {
		message.innerHTML = '<h2>😢 Yutqazdingiz</h2>'
		restartBtn.classList.remove('hidden')
	}
}

// 🔄 Restart
restartBtn.addEventListener('click', () => {
	overlay.style.display = 'none'
	restartBtn.classList.add('hidden')
	giftBox.classList.add('hidden')
	document.body.style.background = 'linear-gradient(135deg, #89f7fe, #66a6ff)'
	score = 10
	scoreGoal = 30
	level = 1
	scoreDisplay.textContent = score + '$'
	gameRunning = true
	moveRedButton(1500)
})

// 🎁 Gift box
giftBox.addEventListener('click', () => {
	message.innerHTML =
		"<h2>🥇 Medal sizniki!</h2><button id='restartGame'>🔄 Qayta boshlash</button>"
	giftBox.classList.add('hidden')
	launchConfetti()

	document.getElementById('restartGame').addEventListener('click', () => {
		overlay.style.display = 'none'
		score = 10
		scoreGoal = 30
		level = 1
		scoreDisplay.textContent = score + '$'
		document.body.style.background = 'linear-gradient(135deg, #89f7fe, #66a6ff)'
		gameRunning = true
		moveRedButton(1500)
	})
})

// 🎉 Confetti effekti
function launchConfetti() {
	for (let i = 0; i < 50; i++) {
		const confetti = document.createElement('div')
		confetti.classList.add('confetti')
		confetti.style.left = Math.random() * 100 + 'vw'
		confetti.style.backgroundColor = `hsl(${Math.random() * 360},100%,50%)`
		confetti.style.animationDuration = Math.random() * 3 + 2 + 's'
		confettiContainer.appendChild(confetti)

		setTimeout(() => {
			confetti.remove()
		}, 5000)
	}
}

// Start
moveRedButton(1500)
