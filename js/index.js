var enterEmail=document.getElementById('enteremail');
var entername=document.getElementById('entername');
var enterpassword=document.getElementById('enterpassword');
var messageError=document.getElementById('messageError');
var messageSuccess=document.getElementById('messageSuccess');
var messageexist=document.getElementById('messageexist');
var login=document.getElementById('login');
var header=document.getElementById('header');
  var userName = localStorage.getItem('userName');


  var regex={
  enterEmail:/^\w{1,10}@(yahoo|gmail|hotmail)\.(com|net)$/i,
  enterpassword:/^\w{5,15}$/i,
  entername:/^\w{5,15}$/i
  }
var arr=[];
if(localStorage.getItem('e-mail')){
  arr=JSON.parse(localStorage.getItem('e-mail'))
}
function createEmail(){
  var emaill={
    p_email:enterEmail.value,
    p_password:enterpassword.value,
  }
  arr.push(emaill);
  localStorage.setItem('e-mail',JSON.stringify(arr));
}
function checkCorrect(){
if (regex.enterEmail.test(enterEmail.value) && regex.enterpassword.test(enterpassword.value)) {
messageSuccess.classList.remove('d-none');
messageSuccess.classList.add('d-block')
  messageError.classList.add('d-none');
    messageexist.classList.add('d-none');
      // localStorage.settItem('userName', entername.value);
       window.location.href = "../html/welcome.html";

  
   
}
else if(!regex.enterEmail.test(enterEmail.value) && regex.enterpassword.test(enterpassword.value)){
  messageexist.classList.remove('d-none');
    messageexist.classList.add('d-block');
    messageSuccess.classList.add('d-none');
   
    messageError.classList.add('d-none');
}
else if(regex.enterEmail.test(enterEmail.value) && !regex.enterpassword.test(enterpassword.value)){
  messageexist.classList.remove('d-none');
    messageexist.classList.add('d-block');
    messageSuccess.classList.add('d-none');
   
    messageError.classList.add('d-none');
}
else{
  messageError.classList.remove('d-none');
  messageError.classList.add('d-block');
  messageSuccess.classList.add('d-none');
    messageexist.classList.add('d-none');
}

}
function signUp(){



if (regex.enterEmail.test(enterEmail.value) && regex.enterpassword.test(enterpassword.value)&& regex.entername.test(entername.value)) {

messageSuccess.classList.remove('d-none');
messageSuccess.classList.add('d-block');
  messageError.classList.add('d-none');

}
else{
  messageError.classList.remove('d-none');
  messageError.classList.add('d-block');
  messageSuccess.classList.add('d-none');
}
}


  function displayEmail(){
if (regex.enterEmail.test(enterEmail.value) && regex.enterpassword.test(enterpassword.value)){
header.innerHTML=` <h1 id="username">welcome${entername.value}</h1>
`
}
 
  }
  function combainFunction(){
    if( checkCorrect()){
      displayEmail();
    }

  }











