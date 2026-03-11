/* =============================
   SECTION TOGGLE
============================= */
function showSection(sectionId) {

    document.querySelectorAll(".section").forEach(section => {
        section.style.display = "none";
    });

    document.getElementById(sectionId).style.display = "block";
}

/* =============================
   BIN FORM TOGGLE
============================= */
function showBinForm(type) {

    document.getElementById("addBinForm").style.display = "none";
    document.getElementById("deleteBinForm").style.display = "none";

    if(type === "add") {
        document.getElementById("addBinForm").style.display = "block";
    } else {
        document.getElementById("deleteBinForm").style.display = "block";
    }
}

/* =============================
   TRUCK FORM TOGGLE
============================= */
function showTruckForm(type) {

    document.getElementById("addTruckForm").style.display = "none";
    document.getElementById("deleteTruckForm").style.display = "none";

    if(type === "add") {
        document.getElementById("addTruckForm").style.display = "block";
    } else {
        document.getElementById("deleteTruckForm").style.display = "block";
    }
}

/* =============================
   TWILIO FORM TOGGLE
============================= */
function showTwilioForm(type) {

    document.getElementById("addTwilioForm").style.display = "none";
    document.getElementById("viewTwilioForm").style.display = "none";

    if(type === "add") {
        document.getElementById("addTwilioForm").style.display = "block";
    } else {
        document.getElementById("viewTwilioForm").style.display = "block";
    }
}
function showSection(sectionId) {

    document.querySelectorAll(".section").forEach(section => {
        section.style.display = "none";
    });

    document.getElementById(sectionId).style.display = "block";

    // 🔥 Load history automatically
    if(sectionId === "historySection"){
        loadHistory();
    }
}
function addBin(){

    const binId = document.getElementById("binId").value.trim();
    const area = document.getElementById("binArea").value.trim();
    const latitude = document.getElementById("latitude").value.trim();
    const longitude = document.getElementById("longitude").value.trim();
    const channelId = document.getElementById("channelId").value.trim();
    const apiKey = document.getElementById("binApiKey").value.trim();

    if(!binId || !area || !latitude || !longitude){
        alert("Please fill Bin ID, Area, Latitude and Longitude");
        return;
    }

    console.log("Sending:", latitude, longitude); // DEBUG

    fetch("http://127.0.0.1:5000/add-bin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            bin_code: binId,
            location_name: area,
            latitude: parseFloat(latitude),
            longitude: parseFloat(longitude),
            channel_id: channelId,
            api_key: apiKey
        })
    })
    .then(res => res.json())
    .then(data => {
        alert(data.message);

        // Clear inputs
        document.getElementById("binId").value = "";
        document.getElementById("binArea").value = "";
        document.getElementById("latitude").value = "";
        document.getElementById("longitude").value = "";
    })
    .catch(err => {
        console.error(err);
        alert("Error adding bin");
    });
}
function deleteBin(){

    const binCode = document.getElementById("deleteBinCode").value.trim();

    if(!binCode){
        alert("Please enter Bin Code");
        return;
    }

    fetch(`http://127.0.0.1:5000/delete-bin/${binCode}`, {
        method: "DELETE"
    })
    .then(res => res.json())
    .then(data => {
        alert(data.message);

        // Clear input
        document.getElementById("deleteBinCode").value = "";

        addHistory("Bin Deleted", binCode);
    })
    .catch(err => {
        console.error(err);
        alert("Error deleting bin");
    });
}
function saveTwilio(){

    const truckId = document.getElementById("twilioTruckId").value;

    if(truckId === ""){
        alert("Please select Truck ID");
        return;
    }

    fetch("http://127.0.0.1:5000/save-twilio", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            truck_id: truckId,
            account_sid: document.getElementById("accountSid").value,
            auth_token: document.getElementById("authToken").value,
            from_number: document.getElementById("fromNumber").value
        })
    })
    .then(res => res.json())
    .then(data => {
        alert(data.message);
        addHistory("Twilio Updated", truckId);
    })
    .catch(err => alert("Error saving Twilio"));
}    
function addHistory(action, details){

    fetch("http://127.0.0.1:5000/add_history", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            action: action,
            details: details
        })
    })
    .then(res => res.json())
    .then(data => {
        console.log(data);

        // 🔥 Reload history table automatically
        loadHistory();
    });
}
function loadHistory(){

    fetch("http://127.0.0.1:5000/get_history")
    .then(res => res.json())
    .then(logs => {

        const historyBody = document.getElementById("historyBody");
        historyBody.innerHTML = "";

        if(logs.length === 0){
            document.getElementById("noHistory").style.display = "block";
            return;
        }

        document.getElementById("noHistory").style.display = "none";

        logs.forEach(log => {
            let row = `
                <tr>
                    <td>${log.date}</td>
                    <td>${log.action}</td>
                    <td>${log.details}</td>
                </tr>
            `;
            historyBody.innerHTML += row;
        });
    });
}
function logout(){
    localStorage.clear();
    window.location.href = "../login.html";
}
function addTruck(){

    const truckNumber = document.getElementById("truckId").value.trim();
    const latitude = document.getElementById("truckLatitude").value;
    const longitude = document.getElementById("truckLongitude").value;
    const area = document.getElementById("truckArea").value;

    if(truckNumber === ""){
        alert("Please enter Truck Number");
        return;
    }

    if(latitude === "" || longitude === ""){
        alert("Please enter Latitude and Longitude");
        return;
    }

    fetch("http://127.0.0.1:5000/add-truck", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            truck_number: truckNumber,
            latitude: parseFloat(latitude),
            longitude: parseFloat(longitude),
            area: area
        })
    })
    .then(res => res.json())
    .then(data => {
        alert(data.message);

        // Clear fields
        document.getElementById("truckId").value = "";
        document.getElementById("truckLatitude").value = "";
        document.getElementById("truckLongitude").value = "";
        document.getElementById("truckArea").value = "";
    })
    .catch(error => {
        console.error(error);
        alert("Error adding truck");
    });
}
function loadBins(){

    const selectedArea = document.getElementById("areaSelect").value;

    fetch(`http://127.0.0.1:5000/api/bins?area=${selectedArea}`)
    .then(res => res.json())
    .then(data => {
        renderBins(data);
    });
}
function loadAreas(){
    fetch("/api/areas")
    .then(res=>res.json())
    .then(data=>{
        const select=document.getElementById("areaSelect");
        select.innerHTML="<option value=''>All Areas</option>";
        data.forEach(area=>{
            select.innerHTML+=`<option value="${area}">${area}</option>`;
        });
    });
}
console.log("Dashboard JS Loaded");
/* =============================
   DELETE TRUCK
============================= */

function deleteTruck(){

    const truckId = document.getElementById("deleteTruckId").value.trim();

    if(truckId === ""){
        alert("Please enter Truck ID");
        return;
    }

    fetch(`http://127.0.0.1:5000/delete-truck/${truckId}`,{
        method:"DELETE"
    })
    .then(res => res.json())
    .then(data => {

        alert(data.message);

        // clear field
        document.getElementById("deleteTruckId").value = "";

        // save history
        addHistory("Truck Deleted", truckId);

    })
    .catch(error => {
        console.error(error);
        alert("Error deleting truck");
    });

}