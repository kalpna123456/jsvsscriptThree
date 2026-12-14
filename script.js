let Mainbtnone = document.getElementById('main-btn-one');
let Mainbtntwo = document.getElementById('main-btn-two');
let Mainbtnthree = document.getElementById('main-btn-three');
let Mainbtnfour = document.getElementById('main-btn-four');
let Center = document.getElementById('center');
let Gamebox = document.getElementById('game-box');
let Add = document.getElementById('Add');
let selectedBox = null;



if (localStorage.getItem('leftBoxes')) {
    Gamebox.innerHTML = localStorage.getItem('leftBoxes');
    Mainbtnone = document.getElementById('main-btn-one');
    Mainbtntwo = document.getElementById('main-btn-two');
    Mainbtnthree = document.getElementById('main-btn-three');
    Mainbtnfour = document.getElementById('main-btn-four');
}



let show = localStorage.getItem('show3');
if(show){
    Center.innerHTML = show;
}


Mainbtnone.addEventListener('click',function(){

    if(Center.innerHTML !== ""){
        alert("please pehle box delete karo!");
       }
       else{
        Center.innerHTML =  ` <div class="one" style="width: 150px; height: 150px;">One</div>`
        localStorage.setItem('show3',Center.innerHTML);
        selectedBox = Mainbtnone;

       }
});


Mainbtntwo.addEventListener('click',function(){
   
   if(Center.innerHTML !== ""){
    alert("phele box ko delete karo");
   }
   else{
    Center.innerHTML =`
     <div class="two" style="width: 150px; height: 150px;">two</div>`
      localStorage.setItem('show3',Center.innerHTML);
       selectedBox = Mainbtntwo;
   }
});

Mainbtnthree.addEventListener('click',function(){
   
    if(Center.innerHTML !== ""){
        alert("phele box ko delete karo");
    }
    else{
        Center.innerHTML =`
    <div class="three" style="width: 150px; height: 150px;">Three</div>
       `;
        localStorage.setItem('show3',Center.innerHTML);
         selectedBox = Mainbtnthree;
    }
});

Mainbtnfour.addEventListener('click',function(){
   if(Center.innerHTML !== ""){
    alert("phele box ko delte karo");
   }
   else{
    
    Center.innerHTML =`
    <div class="four" style="width: 150px; height: 150px;">four </div>
       `;
        localStorage.setItem('show3',Center.innerHTML);
         selectedBox = Mainbtnfour;
   }
});



function deleteItem() {
    if (Center.innerHTML === "") {
        alert("Center pehle se khali hai!");
    } else {
        Center.innerHTML = ""; // Sirf center ke andar wala box remove hoga
        localStorage.removeItem('show3');
    }
}


// chnage shape

let Bgred = document.getElementById('bg-red');
let Bgblue = document.getElementById('bg-blue');
let Bgyellow = document.getElementById('bg-yellow');
let Bggreen = document.getElementById('bg-green');

Bgred.addEventListener('click',function(){
    let box = Center.firstElementChild;
    if(box){
        box.style.backgroundColor = "red";
        localStorage.setItem('show3',Center.innerHTML);
    }
    else {
        alert("Pehle koi box center mein layein!");
    }
});

Bgblue.addEventListener('click',function(){
    let box = Center.firstElementChild;
    if(box){
        box.style.backgroundColor ="blue";
        localStorage.setItem('show3',Center.innerHTML);
    }
    else{
        alert('phele koi box center main layein');
    }
});

// 3. Yellow Color
Bgyellow.addEventListener('click', function() {
    let box = Center.firstElementChild;
    if (box) {
        box.style.backgroundColor = "yellow";
        localStorage.setItem('show3', Center.innerHTML);
    } else {
        alert("Pehle koi box center mein layein!");
    }
});

// 4. Green Color
Bggreen.addEventListener('click', function() {
    let box = Center.firstElementChild;
    if (box) {
        box.style.backgroundColor = "green";
        localStorage.setItem('show3', Center.innerHTML);
    } else {
        alert("Pehle koi box center mein layein!");
    }
});

// color chnage 

let Colorblack = document.getElementById('color-black');
let Colorwhite = document.getElementById('color-white');


Colorblack.addEventListener('click',function(){
    let Color = Center.firstElementChild;
    if(Color){
        Color.style.color = "black";
        localStorage.setItem('show3',Center.innerHTML);
    }
    else{
        alert('phele box ko center mein layein!');
    }
});
// 2. Blue Text Color
Colorwhite.addEventListener('click', function() {
    let Color = Center.firstElementChild;
    if (Color) {
        Color.style.color = "white";
        localStorage.setItem('show3', Center.innerHTML);
    } else {
        alert('Pehle box ko center mein layein!');
    }
});

// inside text change 

let Textone = document.getElementById('text-one');
let Texttwo = document.getElementById('text-two');
let Textthree = document.getElementById('text-three');
let Textfour = document.getElementById('text-four');


Textone.addEventListener('click',function(){
    let text = Center.firstElementChild;

    if(text){
        text.innerText = "One";
        localStorage.setItem('show3',Center.innerHTML);
    }
    else{
        alert('phele app box ko center main layein!');
    }
});
Texttwo.addEventListener('click', function() {
    let text = Center.firstElementChild;
    if (text) {
        text.innerText = "Two";
        localStorage.setItem('show3', Center.innerHTML);
    } else {
        alert('Pehle aap box ko center main layein!');
    }
});

Textthree.addEventListener('click', function() {
    let text = Center.firstElementChild;
    if (text) {
        text.innerText = "Three";
        localStorage.setItem('show3', Center.innerHTML);
    } else {
        alert('Pehle aap box ko center main layein!');
    }
});

Textfour.addEventListener('click', function() {
    let text = Center.firstElementChild;
    if (text) {
        text.innerText = "Four";
        localStorage.setItem('show3', Center.innerHTML);
    } else {
        alert('Pehle aap box ko center main layein!');
    }
});

// add btn


Add.addEventListener('click', function() {
    let change = Center.firstElementChild;

    if (!change) {
        alert("Please choose a box first!");
    } else if (selectedBox) {
        if (change.style.backgroundColor) {
            selectedBox.style.backgroundColor = change.style.backgroundColor;
        }
        if (change.style.color) {
            selectedBox.style.color = change.style.color;
        }
        selectedBox.innerText = change.innerText;

        // Left side ke boxes ko save karein taake refresh par blue hi rahe
        localStorage.setItem('leftBoxes', Gamebox.innerHTML);

        Center.innerHTML = "";
        localStorage.removeItem('show3');
    }
});
