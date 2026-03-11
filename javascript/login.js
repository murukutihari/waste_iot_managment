function login() {

    const role = document.getElementById("role").value;
    const username = document.getElementById("username").value;
    const truck_id = document.getElementById("truck_id").value;
    const password = document.getElementById("password").value;
    const error = document.getElementById("error");

    fetch("http://127.0.0.1:5000/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username: username,
            password: password
        })
    })
    .then(res => res.json())
    .then(data => {

        if(data.success){

            sessionStorage.setItem("role", data.role);
            sessionStorage.setItem("user_id", data.user_id);

            if(data.role === "admin"){
                window.location.href = "admin/dashboardadm.html";
            }
            else if(data.role === "observer"){
                window.location.href = "oberver/dashboard.html";
            }
            else if(data.role === "driver"){
                window.location.href = "oberver/driver.html?truck=" + data.user_id;
            }

        } else {
            error.innerText = "Invalid Login!";
        }

    })
    .catch(() => {
        error.innerText = "Server error!";

  });
}
