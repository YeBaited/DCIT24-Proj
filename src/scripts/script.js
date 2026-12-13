let RegisterUsernameInput = document.getElementById("RegisterUsername") 
let RegisterPasswordInput = document.getElementById("RegisterPassword")

let LoginUsernameInput = document.getElementById("LoginUsername") 
let LoginPasswordInput = document.getElementById("LoginPassword")


async function RegisterButton() {
    try {
        const Response = await fetch("server/createAccount.php", {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                ["Username"] : RegisterUsernameInput.value,
                ["Password"] : RegisterPasswordInput.value
            })
        })

        const data = await Response.json()

        if (data.status == "failed") {
            window.alert("Account already existed!")
            return
        };
        window.location.href = "login.html"
    } catch (error) {
        console.log(error)
    }
    
};

async function LoginButton() {

    try {
        const Response = await fetch("server/loginAccount.php", {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                ["Username"] : LoginUsernameInput.value,
                ["Password"] : LoginPasswordInput.value
            })
        })

        const data = await Response.json()

        if (data.status == "failed") {
            window.alert("Account not found!")
            return
        };

        window.alert("Login successfully!")
        window.location.href = "index.html"
    } catch (error) {
        console.log(error)
    }

};