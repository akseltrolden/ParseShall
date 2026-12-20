const canvas = document.getElementById("canvas")
const ctx = canvas.getContext("2d")
const msgi = document.getElementById("inputer")
const msg1 = document.getElementById("msg1")
const msg2 = document.getElementById("msg2")
const radText = 14
const pos = [01,02,03,04,05,06,07,09,10,11,12]
const gpos = {1:[01,04,07,10],2:[02,05,08,11],3:[03,06,09,12]}
//grab incoming text message 1
const bottomMsg = []
const topMsg = []
function parseBottom(n){
  if(bottomMsg.length > 0){bottomMsg.pop(1)}
  bottomMsg.push(n)
  console.log(bottomMsg)
}
function parseTop(n){
  if(topMsg.length > 0){topMsg.pop(1)}
  topMsg.push(n)
  console.log(topMsg)
}
//grab incoming test message 2
//output message 1 as hex text
function hexer(n,l){
  let tc = ""
  //console.log(n.at(0).length)
  for(let i = 0;i<n.at(0).length;i++){
    ctx.beginPath()
    switch(n.at(0).at(i)){
      case "m": case "M":
        ctx.arc(i*30+20,l+20,radText,2*Math.PI,Math.PI,true)
        break
      default:
    }
    if(topMsg.at(0).length > 0){
      switch(topMsg.at(0).at(i)){
        case "a":tc = "#8f0000"
        break
        case "b":tc = "#ff0000"
        break
        case "c":tc = "#8f8f00"
        break
        case "d":tc = "#ff8f00"
        break
        case "e":tc = "#ffff00"
        break
        case "f":tc = "#8f008f"
        break
        case "g":tc = "#ff008f"
        break
        case "h":tc = "#ff00ff"
        break
        case "i":tc = "#8f8f8f"
        break
        case "j":tc = "#8f8fff"
        break
        case "k":tc = "#8fff8f"
        break
        case "l":tc = "#ff8f8f"
        break
        case "m":tc = "#8fffff"
        break
        case "n":tc = "#ffff8f"
        break
        case "o":tc = "#ff8fff"
        break
        case "p":tc = "#666666"
        break
        case "q":tc = "#000000"
        break
        case "r":tc = "#000000"
        break
        case "s":tc = "#000000"
        break
        case "t":tc = "#000000"
        break
        case "u":tc = "#000000"
        break
        case "v":tc = "#000000"
        break
        case "w":tc = "#000000"
        break
        case "x":tc = "#000000"
        break
        case "y":tc = "#000000"
        break
        case "z":tc = "#000000"
        break
      default: tc = "#000000"
    }}
    ctx.strokeStyle = tc
    ctx.lineWidth = 2
    ctx.stroke()
    ctx.closePath()
  }
  console.log("stroke "+n+" is stroked")
} 
function render(){
  ctx.clearRect(0,0,canvas.width,canvas.height)
  if(bottomMsg)
  hexer(bottomMsg,11)
}
//overlay hex text with message 2 color text
document.addEventListener("keyup",function(){
  console.log("key down")
  render()
})
