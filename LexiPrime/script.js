//What a friggin mess
// I'm not sure what para and node really do but it is suppose to do html stuff from JS glyph objects
const iframe = document.getElementById("insideweb")
const para = document.createElement("p");
const node = document.createTextNode("");
para.appendChild(node);

function RN(num){
  return Math.floor(Math.random() * num);
  //return "QHXuIiu6pY";
}
function RAN(amount){
  s = "";
  for(a = 0;a< amount;a++){
    num = RN(65)
    switch (num){
      case 0:
        s = s + '0';
        break;
      case 1:
        s = s + '1';
        break;
      case 2:
        s = s + '2';
        break;
      case 3:
        s = s + '3';
        break;
      case 4:
        s = s + '4';
        break;
      case 5:
        s = s + '5';
        break;
      case 6:
        s = s + '6';
        break;
      case 7:
        s = s + '7';
        break;
      case 8:
        s = s + '8';
        break;
      case 9:
        s = s + '9';
        break;
      case 10:
        s = s + 'a';
        break;
      case 11:
        s = s + 'b';
        break;
      case 12:
        s = s + 'c';
        break;
      case 13:
        s = s + 'd';
        break;
      case 14:
        s = s + 'e';
        break;
      case 15:
        s = s + 'f';
        break;
      case 16:
        s = s + 'g';
        break;
      case 17:
        s = s + 'h';
        break;
      case 18:
        s = s + 'i';
        break;
      case 19:
        s = s + 'j';
        break;
      case 20:
        s = s + 'k';
        break;
      case 21:
        s = s + 'l';
        break;
      case 22:
        s = s + 'm';
        break;
      case 23:
        s = s + 'n';
        break;
      case 24:
        s = s + 'o';
        break;
      case 25:
        s = s + 'p';
        break;
      case 26:
        s = s + 'q';
        break;
      case 27:
        s = s + 'r';
        break;
      case 28:
        s = s + 's';
        break;
      case 29:
        s = s + 't';
        break;
      case 30:
        s = s + 'u';
        break;
      case 31:
        s = s + 'v';
        break;
      case 32:
        s = s + 'w';
        break;
      case 33:
        s = s + 'x';
        break;
      case 34:
        s = s + 'y';
        break;
      case 35:
        s = s + 'z';
        break;
      case 36:
        s = s + 'A';
        break;
      case 37:
        s = s + 'B';
        break;
      case 38:
        s = s + 'C';
        break;
      case 39:
        s = s + 'D';
        break;
      case 40:
        s = s + 'E';
        break;
      case 41:
        s = s + 'F';
        break;
      case 42:
        s = s + 'G';
        break;
      case 43:
        s = s + 'H';
        break;
      case 44:
        s = s + 'I';
        break;
      case 45:
        s = s + 'J';
        break;
      case 46:
        s = s + 'K';
        break;
      case 47:
        s = s + 'L';
        break;
      case 48:
        s = s + 'M';
        break;
      case 49:
        s = s + 'N';
        break;
      case 50:
        s = s + 'O';
        break;
      case 51:
        s = s + 'P';
        break;
      case 52:
        s = s + 'Q';
        break;
      case 53:
        s = s + 'R';
        break;
      case 54:
        s = s + 'S';
        break;
      case 55:
        s = s + 'T';
        break;
      case 56:
        s = s + 'U';
        break;
      case 57:
        s = s + 'V';
        break;
      case 58:
        s = s + 'W';
        break;
      case 59:
        s = s + 'X';
        break;
      case 60:
        s = s + 'Y';
        break;
      case 61:
        s = s + 'Z';
        break;
      case 62:
        s = s + '_';
        break;
      case 63:
        s = s + '-';
        break;

    };
  }return s;
}
var iframeWin;
 //var lorem = alert(iframeWin.lorem);


function getYTN() {
  num = RAN(11);
  console.log(num)
  return num;
}
function getVideo() {
  ran = 1;
  if(ran == 2){vid = "https://www.youtube.com/embed?max-results=0&controls=1&showinfo=0&rel=0&listType=user_uploads&list=SecretAgentBob";}
  if(ran == 1){vid = "https://www.youtube.com/embed/"+ getYTN();}
  if(ran == 0){vid = "https://www.youtube.com/embed/vQHXuIiu6pY";}
  iframe.src = vid;
  return 0;
}
function isPlaying() {
  vid = iframe;
  if(vid.currentTime > 0){
    return 1;
  }
  else {
    return 0;
  }
}
function findVideo() {
  getVideo();
  if(setTimeout(),1){
    findVideo();
    return 1;
  }
  else {
    console.log('is valid');
    return 0;
  }
  /*for(pT = 0;pT < 100;pT++){
    if(isPlaying()>0){console.log('is playing')}
  };
  if(!isPlaying()==1){
    findVideo();
  }*/
}
//facade is a pattern
class facade {
  constructor(){
  }
};

//command stuffs
const base_time = t => [t];
const cstream = [null];

//canvas stuff
const background = document.getElementById("backdrop");
const overlay = document.getElementById("overlay");
const ctx = overlay.getContext("2d");
const tElement = document.getElementById("texter");
const Rectangle = (x1,y1,x2,y2,l,c,d) => {
  if (d === 'true'){
    ctx.beginPath();
    ctx.lineWidth =l;
    ctx.strokeStyle = c;
    ctx.rect(x1, y1, x2, y2);
    ctx.stroke();
  }
}
const rect = Rectangle(-7,-7,8,8,8,"green",'true');
class glyph {
  constructor(rect,text,svg,image){
    this.rect = Rectangle(rect);
    this.text = text;
    this.image = image;
  }
  addText(){
    tElement.appendChild(para);
  }
}

function com(c) {
  var parsed=[];
  var msg=[];
  for (let i = 1; i < c.length; i++) {
    switch (c[i]) {
        case ".":
        parsed.push(". \n");
        break;
      case " ":
        parsed.push(". ");
        break;
      case "0":
        parsed.push("zero");
        break;
      case "1":
        parsed.push("one");
        break;
      case "2":
        parsed.push("two");
        break;
      case "3":
        parsed.push("three");
        break;
      case "4":
        parsed.push("four");
        break;
      case "5":
        parsed.push("five");
        break;
      case "6":
        parsed.push("six");
        break;
      case "7":
        parsed.push("seven");
        break;
      case "8":
        parsed.push("eight");
        break;
      case "9":
        parsed.push("nine");
        break;
      case "a":
        parsed.push("away from");
        break;
      case "b":
        parsed.push("contact");
        break;
      case "c":
        parsed.push("process or recieve");
        break;
      case "d":
        parsed.push("sturdy");
        break;
      case "e":
        parsed.push("present");
        break;
      case "f":
        parsed.push("energy");
        break;
      case "g":
        parsed.push("given");
        break;
      case "h":
        parsed.push("high up");
        break;
      case "i":
        parsed.push("singular");
        break;
      case "j":
        parsed.push("judge");
        break;
      case "k":
        parsed.push("recieved");
        break;
      case "l":
        parsed.push("in body");
        break;
      case "m":
        parsed.push("touch");
        break;
      case "n":
        parsed.push("poised");
        break;
      case "o":
        parsed.push("forward");
        break;
      case "p":
        parsed.push("impact");
        break;
      case "q":
        parsed.push("recieve");
        break;
      case "r":
        parsed.push("action");
        break;
      case "s":
        parsed.push("process");
        break;
      case "t":
        if (p[i + 1] === "h") {
          parsed.push("lofty");
          i++;
        } else {
          parsed.push("pointy or hard");
        }
        break;
      case "u":
        parsed.push("going toward");
        break;
      case "v":
        parsed.push("synergy");
        break;
      case "w":
        parsed.push("from far coming closer");
        break;
      case "x":
        parsed.push("process of recieving");
        break;
      case "y":
        parsed.push("presently leaving");
        break;
      case "z":
        parsed.push("protection");
        break;
    }
  }
  for (let j = 1; j < parsed.length; j++) {
    if (parsed[j+1] !== ";") {
      msg = msg + parsed[j] + " ";
    } else {
      msg = msg + parsed[j];
    }
  }
  return msg;
}
function parse(p) {
  var parsed = []
  var msg = [];
  for (let i = 0; i < p.length; i++) {
    switch (p[i]) {
      case ".":
        parsed.push("|");
        break;
      case " ":
        parsed.push(". ");
        break;
      case "0":
        parsed.push("zero");
        break;
      case "1":
        parsed.push("one");
        break;
      case "2":
        parsed.push("two");
        break;
      case "3":
        parsed.push("three");
        break;
      case "4":
        parsed.push("four");
        break;
      case "5":
        parsed.push("five");
        break;
      case "6":
        parsed.push("six");
        break;
      case "7":
        parsed.push("seven");
        break;
      case "8":
        parsed.push("eight");
        break;
      case "9":
        parsed.push("nine");
        break;
      case "a":
        parsed.push("away from");
        break;
      case "b":
        parsed.push("contact");
        break;
      case "c":
        parsed.push("process or recieve");
        break;
      case "d":
        parsed.push("sturdy");
        break;
      case "e":
        parsed.push("present");
        break;
      case "f":
        parsed.push("energy");
        break;
      case "g":
        parsed.push("given");
        break;
      case "h":
        parsed.push("high up");
        break;
      case "i":
        parsed.push("singular");
        break;
      case "j":
        parsed.push("judge");
        break;
      case "k":
        parsed.push("recieved");
        break;
      case "l":
        parsed.push("in body");
        break;
      case "m":
        parsed.push("touch");
        break;
      case "n":
        parsed.push("poised");
        break;
      case "o":
        parsed.push("forward");
        break;
      case "p":
        parsed.push("impact");
        break;
      case "q":
        parsed.push("recieve");
        break;
      case "r":
        parsed.push("action");
        break;
      case "s":
        parsed.push("process");
        break;
      case "t":
        if (p[i + 1] === "h") {
          parsed.push("lofty");
          i++;
        } else {
          parsed.push("pointy or hard");
        }
        break;
      case "u":
        parsed.push("going toward");
        break;
      case "v":
        parsed.push("synergy");
        break;
      case "w":
        parsed.push("from far coming closer");
        break;
      case "x":
        parsed.push("process of recieving");
        break;
      case "y":
        parsed.push("presently leaving");
        break;
      case "z":
        parsed.push("protection");
        break;
      default: parsed.push("");
    }
  }
  for (let j = 1; j < parsed.length; j++) {
    if (parsed[j+1] !== ".") {
      msg = msg + parsed[j] + " ";
    } else {
      msg = msg + parsed[j];
    }
  }
  return msg;
}
