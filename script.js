const envelope = document.getElementById("envelope")
const seal = document.getElementById("seal")
const text = document.getElementById("text")
const nextBtn = document.getElementById("nextBtn")
const music = document.getElementById("music")
let stage = 0

const messages = [
  "I know it's weird for you to receive a letter like this, but I just had to tell you how I feel.",
  "Perhaps I was ignorant at first, but now I see how much of a blessing you were to me.",
  "You make the simplest moments feel special.",
  "Even though most of the time we just sit in silence, I cherish every second of it.",
  "The silence is comfortable, and it speaks volumes about how well we understand each other.",
  "I never imagined that I would be so subtle and soft with someone.",
  "But with you, it just feels as if I was really meant to be that way.",
  "Yes, I know it's cringey to say, but I can't help myself but to admit it",
  "That I really.",
  "Really.",
  "Cherish and adore you."
]

seal.onclick = () => {
  music.play()
  seal.classList.add("break")
  setTimeout(() => {
    envelope.classList.add("open")
  }, 600)
  setTimeout(() => {
    nextBtn.classList.remove("hidden")
    typeWriter(messages[stage])
  }, 2400)
}

nextBtn.onclick = () => {
  stage++
  if (stage < messages.length) {
    smoothTextChange(messages[stage])
  } else {
    text.innerHTML = "Till the end of time, I will."
    nextBtn.style.display = "none"
  }
}

function typeWriter(message) {
  text.innerHTML = ""
  let i = 0
  let typing = setInterval(() => {
    text.innerHTML += message.charAt(i)
    i++
    if (i >= message.length) {
      clearInterval(typing)
    }
  }, 70) 
} 

function smoothTextChange(newMessage) {
  text.style.opacity = 0
  setTimeout(() => {
    typeWriter(newMessage)
    text.style.opacity = 1
  }, 900)
}