
// PIN Coding

let rightPin = 1234;
let balance = 50000;


function checkPIN(){
  let userPin = document.getElementById('pinInput').value;
  let screen =  document.getElementById('screen');

  if(userPin == rightPin){
     document.getElementById('loginBox').style.display = "none";
     document.getElementById('menuBox').style.display = "block";
     screen.innerHTML = "Unlocked! Now do Withdraw or Deposite."

  }else{
    screen.innerHTML = "PIN is Wrong ! Try Again.";
  }
}

//With Draw 

function withdraw(){

  let amount = document.getElementById('amountInput').value;
  let screen = document.getElementById('screen');

   amount = Number(amount);

   if(amount > 0){
   if(amount <= balance){
    balance = balance - amount ;
    document.getElementById('balance').innerHTML = balance;
    screen.innerHTML = amount = "PKR WithDrawed . New balance is " + balance + ".";
   } else{
    screen.innerHTML = "Balance is not available! Only " + balance + " PKR is Avail.";
   }

   }else{
    screen.innerHTML = "Enter Posistive Amount";
   }

}


// Deposite

function deposit(){
   let amount = document.getElementById('amountInput').value;
      let screen = document.getElementById('screen');

  amount = Number(amount);

  if (amount > 0){
    balance = balance + amount ;
   document.getElementById('balance').innerHTML = balance;
     screen.innerHTML =  amount + "PKR is deposited. New balance is" + balance + ".";
  } else{
        screen.innerHTML = "Enter positive Amount";
  }

}


  



