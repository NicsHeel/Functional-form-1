const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    try {

        const emailinpt = document.getElementById("email").value
        const passwordinpt = document.getElementById("password").value

        const response = await fetch('http://localhost:3000/data')

        if (!response.ok) {
            window.alert("response its not ok")
            console.log("response it is not ok");
            throw new Error("something went wrong")
        }

        const convertRes = await response.json();

        console.log(convertRes);

        const result = convertRes.find((user) => {
            return user.email === emailinpt && user.password === passwordinpt
        })

        if (result) {
            window.alert("yeah you can go to another page")
        } else {
            window.alert("acess denied")
        }

    } catch (error) {
        console.log(error);
        console.log(error.message);
    }
})