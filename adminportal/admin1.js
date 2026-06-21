var userType= "admin";

function showLogin(portalType) {
    const selectionScreen = document.getElementById('selection-screen');
    const loginScreen = document.getElementById('login-screen');
    const title = document.getElementById('login-title');
    const signupLink = document.getElementById('signup-link');

    // Hide selection, show login
    selectionScreen.classList.add('hidden');
    loginScreen.classList.remove('hidden');

    if (portalType === 'admin') {
        title.innerText = "Admin Login";
        signupLink.classList.add('hidden'); // Admins usually don't "self-register"
        userType = "admin";
    } else {
        title.innerText = "User Login";
        userType = "User"
        console.log(userType)
        signupLink.classList.remove('hidden');
    }
}

function sign(){
    if (userType == "admin") {
        window.location.href ="./admin.html";
    }else{
        window.location.href="../testing.html"; 
}
    }


function goBack() {
    document.getElementById('selection-screen').classList.remove('hidden');
    document.getElementById('login-screen').classList.add('hidden');
}

// Simple form submit handler
document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const user = document.getElementById('username').value;
    alert(Logging in as, $,{user});
    // Here you would typically add your Fetch API call to the backend
});