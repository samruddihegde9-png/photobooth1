const video=document.getElementById("video")
const canvas=document.getElementById("canvas")
const ctx=canvas.getContext("2d")

const filterSelect=document.getElementById("filter")
const result=document.getElementById("result")

let photos=[]
let finalStrip

navigator.mediaDevices.getUserMedia({video:true})
.then(stream=>{
video.srcObject=stream
})

filterSelect.addEventListener("change",()=>{
video.style.filter=filterSelect.value
})

startSparkles()

function enterBooth(){

document.getElementById("birthdayScreen").style.display="none"

launchConfetti()

}

async function startBooth(){

photos=[]

document.getElementById("previewStrip").innerHTML=""
result.innerHTML=""

for(let i=0;i<4;i++){

await countdown()

capture()

}

createStrip()

}

function countdown(){

return new Promise(resolve=>{

let count=3

const display=document.getElementById("countdown")

const timer=setInterval(()=>{

display.innerText=count

count--

if(count<0){

clearInterval(timer)
display.innerText=""
resolve()

}

},1000)

})

}

function flash(){

let f=document.getElementById("flash")

f.style.opacity=1

setTimeout(()=>{

f.style.opacity=0

},120)

}

function capture(){

flash()

ctx.filter=filterSelect.value

ctx.drawImage(video,0,0,400,400)

let img=canvas.toDataURL("image/png")

photos.push(img)

let preview=document.getElementById("previewStrip")

let thumb=document.createElement("img")

thumb.src=img

preview.appendChild(thumb)

}

function createStrip(){

let strip=document.createElement("canvas")

strip.width=420
strip.height=1800

let sctx=strip.getContext("2d")

sctx.fillStyle="#ffffff"
sctx.fillRect(0,0,420,1800)

sctx.strokeStyle="#000"
sctx.lineWidth=4
sctx.strokeRect(5,5,410,1790)

let loaded=0

for(let i=0;i<4;i++){

let img=new Image()
img.src=photos[i]

img.onload=function(){

sctx.drawImage(img,30,30+i*420,360,360)

loaded++

if(loaded===4){

decorateStrip(sctx)

}

}

}

finalStrip=strip

result.appendChild(strip)

}

function decorateStrip(sctx){

let now=new Date()

let year=now.getFullYear()
let month=String(now.getMonth()+1).padStart(2,'0')
let day=String(now.getDate()).padStart(2,'0')

let hours=String(now.getHours()).padStart(2,'0')
let minutes=String(now.getMinutes()).padStart(2,'0')

let dateText=year+"."+month+"."+day
let timeText=hours+":"+minutes

sctx.fillStyle="black"
sctx.textAlign="center"

sctx.font="26px Poppins"

sctx.fillText(dateText,210,1700)

sctx.font="24px Poppins"

sctx.fillText(timeText,210,1740)

}

function downloadStrip(){

if(!finalStrip){

alert("Take photos first!")
return

}

let link=document.createElement("a")

link.download="photostrip.png"
link.href=finalStrip.toDataURL()

link.click()

}

function launchConfetti(){

for(let i=0;i<40;i++){

let confetti=document.createElement("div")

confetti.className="confetti"

confetti.style.left=Math.random()*100+"%"

document.body.appendChild(confetti)

setTimeout(()=>{

confetti.remove()

},3000)

}

}

function startSparkles(){

for(let i=0;i<30;i++){

let s=document.createElement("div")

s.className="sparkle"

s.style.left=Math.random()*100+"%"

s.style.animationDuration=3+Math.random()*5+"s"

document.body.appendChild(s)

}

}