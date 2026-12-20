const input = document.getElementById('input')
const output = document.getElementById('output')
const parce = document.getElementById('parce')
const freq = document.getElementById('freq')
const fa = document.getElementById('fa')
function parse(){
  let inp = input.value.split("")
  let out = new String()
  for(let is of inp){
    switch(is){
      case 'A':
      case 'a':
        let a = document.getElementById('a').value
        out += a
        break;
      case 'B':
      case 'b':
        let b = document.getElementById('b').value
        out += b
        break;
      case 'C':
      case 'c':
        let c = document.getElementById('c').value
        out += c
        break;
      case 'D':
      case 'd':
        let d = document.getElementById('d').value
        out += d
        break;
      case 'E':
      case 'e':
        let e = document.getElementById('e').value
        out += e
        break;
      case 'F':
      case 'f':
        let f = document.getElementById('f').value
        out += f
        break;
      case 'G':
      case 'g':
        let g = document.getElementById('g').value
        out += g
        break;
      case 'H':
      case 'h':
        let h = document.getElementById('h').value
        out += h
        break;
      case 'I':
      case 'i':
        let i = document.getElementById('i').value
        out += i
        break;
      case 'J':
      case 'j':
        let j = document.getElementById('j').value
        out += j
        break;
      case 'K':
      case 'k':
        let k = document.getElementById('k').value
        out += k
        break;
      case 'L':
      case 'l':
        let l = document.getElementById('l').value
        out += l
        break;
      case 'M':
      case 'm':
        let m = document.getElementById('m').value
        out += m
        break;
      case 'N':
      case 'n':
        let n = document.getElementById('n').value
        out += n
        break;
      case 'O':
      case 'o':
        let o = document.getElementById('o').value
        out += o
        break;
      case 'P':
      case 'p':
        let p = document.getElementById('p').value
        out += p
        break;
      case 'Q':
      case 'q':
        let q = document.getElementById('q').value
        out += q
        break;
      case 'R':
      case 'r':
        let r = document.getElementById('r').value
        out += r
        break;
     case 'S':
      case 's':
        let s = document.getElementById('s').value
        out += s
        break;
      case 'T':
      case 't':
        let t = document.getElementById('t').value
        out += t
        break;
      case 'U':
      case 'u':
        let u = document.getElementById('u').value
        out += u
        break;
      case 'V':
      case 'v':
        let v = document.getElementById('v').value
        out += v
        break;
      case 'W':
      case 'w':
        let w = document.getElementById('w').value
        out += w
        break;
      case 'X':
      case 'x':
        let x = document.getElementById('x').value
        out += x
        break;
      case 'Y':
      case 'y':
        let y = document.getElementById('y').value
        out += y
        break;
      case 'Z':
      case 'z':
        let z = document.getElementById('z').value
        out += z
        break;
      case ' ':
        out += ' '
        break;
      case '.':
        out += '.'
        break;
      case ',':
        out += ','
        break;
      case ':':
        out += ':'
        break;
      default:
        out += is
        
    }
  }
  return out
}
const abc = "abcdefghijklmnopqrstuvwxyz"
const acb = "ETAONRISHDLFCMUGYPWBVKJXZQ"
const freqArray = new Array()
const faTry = new Array()
const FA = new Array()
const FO = new Array()
for(let i = 0;i<28;i++){
  freqArray.push(0)
  faTry.push(0)
}
function f4round(n){
  let sn = n.toString()
  let nsn = sn.slice(0,5)
  let nn = Number.parseFloat(nsn)
  return nn
}
function freqAnalisys(){
  let inp = input.value.split("")
  let out = new String()
  for(let i = 0;i< inp.length;i++){
    freqArray[27] += 1
    switch(inp[i]){
      case 'A':
      case 'a':
        freqArray[0] += 1
        break;
      case 'B':
      case 'b':
        freqArray[1] += 1
       break;
      case 'C':
      case 'c':
        freqArray[2] += 1
        break;
      case 'D':
      case 'd':
        freqArray[3] += 1
        break;
      case 'E':
      case 'e':
        freqArray[4] += 1
        break;
      case 'F':
      case 'f':
        freqArray[5] += 1
        break;
      case 'G':
      case 'g':
       freqArray[6] += 1
       break;
      case 'H':
      case 'h':
        freqArray[7] += 1
        break;
      case 'I':
      case 'i':
        freqArray[8] += 1
        break;
      case 'J':
      case 'j':
        freqArray[9] += 1
        freqArray[27] += 1
        break;
      case 'K':
      case 'k':
        freqArray[10] += 1
        break;
      case 'L':
      case 'l':
        freqArray[11] += 1
        break;
      case 'M':
      case 'm':
        freqArray[12] += 1
        break;
      case 'N':
      case 'n':
        freqArray[13] += 1
        break;
      case 'O':
      case 'o':
        freqArray[14] += 1
        break;
      case 'P':
      case 'p':
        freqArray[15] += 1
        break;
      case 'Q':
      case 'q':
        freqArray[16] += 1
        break;
      case 'R':
      case 'r':
        freqArray[17] += 1
        break;
     case 'S':
      case 's':
        freqArray[18] += 1
        break;
      case 'T':
      case 't':
        freqArray[19] += 1
        break;
      case 'U':
      case 'u':
        freqArray[20] += 1
        break;
      case 'V':
      case 'v':
        freqArray[21] += 1
        break;
      case 'W':
      case 'w':
        freqArray[22] += 1
        break;
      case 'X':
      case 'x':
        freqArray[23] += 1
       break;
      case 'Y':
      case 'y':
        freqArray[24] += 1
        break;
      case 'Z':
      case 'z':
        freqArray[25] += 1
        break;
      case ' ':
        freqArray[26] += 1
        break;
      case '.':
        freqArray[27] -= 1
        break;
      case ',':
        freqArray[27] -= 1
        break;
      case ':':
        freqArray[27] -= 1
        break;
      default:
        freqArray[27] -= 1
    }
  }
  for(let n = 0; n <26;n++){
    //console.log(freqArray[n],freqArray[27])
    if(freqArray[n] > 0){faTry[n] = f4round((freqArray[n]/freqArray[27])*100)}
  }
  
  for(let i = 0;i<26;i++){
    //if(Math.max(...faTry) === faTry[i]){FO.push(abc[i].toUpperCase()+":E")}
    FA.push(abc[i].toUpperCase() + ':' + faTry[i])
    FO.push(faTry[i])
    //ETAON RISHD LFCMU GYPWB VKJXZQ
    //TH HE AN RE ER IN ON AT ND ST ES EN OF TE ED OR TI HI AS TO
    //LL EE SS OO TT FF RR NN PP CC
  }
  let FFA = FA.sort(function(a,b){return b.slice(2,7)-a.slice(2,7)})
  let FFO = FO.sort(function(a,b){return b-a})
    for(let n = 0; n<26;n++){
      if(n === 0){FFA[n] = FFA[n].slice(0,2)+acb[n]+"—"+FFO[n]}
      if(n > 0){FFA[n] = " "+FFA[n].slice(0,2)+acb[n]+"—"+FFO[n]}
  }
  return [FFA]
}
parce.onclick=()=>{
  output.innerHTML = parse()
}
fa.onclick=()=>{
  freq.innerHTML = freqAnalisys()
}
fo.onclick=()=>{
  let let1
  let let2
  for(let a = 0;a<FA.length;a++){
    if(a<1){
      let1 = (FA[a].slice(0,1)).toLowerCase()
      let2 = (FA[a].slice(2,3)).toLowerCase()
    }
    if(a>0){
      let1 = (FA[a].slice(1,2)).toLowerCase()
      let2 = (FA[a].slice(3,4)).toLowerCase()

    }
    let ol = document.getElementById(let1)
    //console.log(let1,let2,ol)
    ol.value = let2
  }
}
