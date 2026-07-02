/*************************************************
                AquaQueue Dashboard
                  dashboard.js
                   PART - 1
**************************************************/

/* ============================================
   CHANGE THIS
============================================ */

const SCRIPT_URL = "https://script.google.com/macros/s/AKfycby8RWcQTJq6K_1e6osK5hQYUD3lPTsP7GbGPZxofeYf5jKD_Fh-00ghVAvBmv511lCP/exec";

/* ============================================
   SESSION
============================================ */

const username = localStorage.getItem("username");
const fullName = localStorage.getItem("fullName");

if (!username || !fullName) {

    window.location.href = "index.html";

}

/* ============================================
   ELEMENTS
============================================ */

const typingText = document.getElementById("typingText");

const refillBtn = document.getElementById("refillBtn");

const historyContainer =
document.getElementById("historyContainer");

const toast =
document.getElementById("toast");

const logoutBtn =
document.getElementById("logoutBtn");

const deleteBtn =
document.getElementById("deleteBtn");

const deleteModal =
document.getElementById("deleteModal");

const cancelDelete =
document.getElementById("cancelDelete");

const confirmDelete =
document.getElementById("confirmDelete");

/* ============================================
   API
============================================ */

async function api(data){

    try{

        const response =
        await fetch(SCRIPT_URL,{

            method:"POST",

            body:JSON.stringify(data)

        });

        return await response.json();

    }

    catch(error){

        console.error(error);

        alert("Unable to connect to server.");

    }

}

/* ============================================
   TYPING ANIMATION
============================================ */

function typeWelcome(){

    const message =
`Welcome to AquaQueue
Mr. ${fullName}!`;

    typingText.innerHTML="";

    let index=0;

    function type(){

        if(index<message.length){

            typingText.innerHTML +=
            message.charAt(index);

            index++;

            setTimeout(type,45);

        }

        else{

            typingText.innerHTML +=
            "<span class='cursor'></span>";

        }

    }

    type();

}

/* ============================================
   TOAST
============================================ */

function showToast(message){

    toast.innerHTML=message;

    toast.classList.add("show");

    setTimeout(function(){

        toast.classList.remove("show");

    },2500);

}

/* ============================================
   LOAD HISTORY
============================================ */

async function loadHistory(){

    historyContainer.innerHTML=
    "<p style='color:#cbdcf4'>Loading...</p>";

    const result =
    await api({

        action:"getRefillHistory"

    });

    if(!result.success){

        historyContainer.innerHTML=
        "<p>No History Available.</p>";

        return;

    }

    historyContainer.innerHTML="";

    result.data.forEach(function(item){

        historyContainer.innerHTML += `

<div class="history-card">

<div class="history-name">

${item.fullName}

</div>

<div class="history-username">

@${item.username}

</div>

<div class="history-time">

${item.date} • ${item.time}

</div>

</div>

`;

    });

}

/* ============================================
   REFILL BUTTON
============================================ */

async function refillWater(){

    refillBtn.disabled = true;

    refillBtn.innerHTML = "Saving...";

    const result = await api({

        action:"refillWater",

        username:username

    });

    refillBtn.disabled = false;

    refillBtn.innerHTML = "💧 I Filled The Water Can";

    if(result.success){

        showToast("Your entry is Saved!");

        loadHistory();

    }

    else{

        alert(result.message);

    }

}

/* ============================================
   LOGOUT
============================================ */

function logout(){

    localStorage.removeItem("username");

    localStorage.removeItem("fullName");

    window.location.href="index.html";

}

/* ============================================
   DELETE ACCOUNT MODAL
============================================ */

function openDeleteModal(){

    deleteModal.style.display="flex";

}

function closeDeleteModal(){

    deleteModal.style.display="none";

}

/* ============================================
   DELETE ACCOUNT
============================================ */

async function deleteAccount(){

    const result = await api({

        action:"deleteAccount",

        username:username

    });

    if(result.success){

        alert("Account Deleted Successfully.");

        localStorage.clear();

        window.location.href="index.html";

    }

    else{

        alert(result.message);

    }

}

/* ============================================
   EVENTS
============================================ */

refillBtn.addEventListener(

    "click",

    refillWater

);

logoutBtn.addEventListener(

    "click",

    logout

);

deleteBtn.addEventListener(

    "click",

    openDeleteModal

);

cancelDelete.addEventListener(

    "click",

    closeDeleteModal

);

confirmDelete.addEventListener(

    "click",

    deleteAccount

);

/* Close modal when clicking outside */

window.addEventListener("click",function(e){

    if(e.target===deleteModal){

        closeDeleteModal();

    }

});

/* ============================================
   INITIALIZE PAGE
============================================ */

window.onload=function(){

    typeWelcome();

    loadHistory();

};