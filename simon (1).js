let userarr=[];
let gamesequencearr=[];
let arr=["pink","green","orange","blue"];
let startgame=false;
let level=0;
//start the game:=
document.addEventListener("keypress",function(){
  if(startgame==false){
    console.log("the game will be started!")
    startgame=true;
    random_btn();
    user_bt();
  }
});
function match(i){
    if(gamesequencearr[i]==userarr[i]){
      if(gamesequencearr.length==userarr.length){
        setTimeout(random_btn,1000);
      }
    }
    else{
      p.innerHTML=`Game over! your score is <b>${level}</b> <br>Please again enter the key to start! `
      document.querySelector("body").style.backgroundColor="red";
     setTimeout(function(){
      document.querySelector("body").style.backgroundColor="white";
     },150);
    }
 
  }
//when random button is pressed:=
function flash_button(btn){
  btn.classList.add("flash");
  setTimeout(function(){
    btn.classList.remove("flash")
  },250);
}
//when user press the button
function user_btn(btn){
  btn.classList.add("user");
  setTimeout(function() {
    btn.classList.remove("user")
  }, 250);
}
let p=document.querySelector("p")
//generate the random number:=
function random_btn(){
  userarr=[];
  level++;
  p.innerText=(`level${level}`)
  let random_num=Math.floor(Math.random()*4);
  let random_arr=arr[random_num];
  let random_but=document.querySelector(`.${random_arr}`);
  gamesequencearr.push(random_arr);
  console.log(gamesequencearr);
  flash_button(random_but);
};
//click the button:=
function user_bt(){
  let btns=document.querySelectorAll(".div1");
  for(buts of btns){
      buts.addEventListener("click",function(){
      console.log("the button is pressed!");
      let click=this;
      user_btn(click);
      let username=click.getAttribute("id");
      userarr.push(username);
     match(userarr.length-1);
    })
  }
}
//make a function to reset the game:=
function reset(){
  startgame=false;
  level=0;
  userarr=[];
  gamesequencearr=[];

}




