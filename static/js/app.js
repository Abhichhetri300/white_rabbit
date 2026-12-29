async function getMimoStatus() {
    //To grab the data from /api/status and store in data variable//
    const response = await fetch("/api/status");
    const data = await response.json();
    //To grab the name and version variable and changing it according to the value of backend server//
   /* document.getElementById("mimo-name").textContent = data.name;
    document.getElementById("mimo-version").textContent = data.version; */
    console.log("Disk data:", data.disk_used, data.disk_total);
    //creating a variable with const. To different value online and offline// 
    const statusElement = document.getElementById("mimo-status");

    //textConstent grep the text content inside the id and changes it with the value of  data.status, and classnamee changes css class based on the api status //
    statusElement.textContent = data.status;
    statusElement.className = "connection " + data.status;


    //System statistics
    document.getElementById("cpu-usage").textContent = data.cpu + "%";
    document.getElementById("ram-usage").textContent = data.ram + "%";
    document.getElementById("temperature").textContent = data.temperature + "°C";
    document.getElementById("uptime").textContent = data.uptime;
    document.getElementById("disk-usage").textContent =
        Math.round((data.disk_used / data.disk_total) * 100) + "%";

    document.getElementById("disk-details").textContent =
        data.disk_used + " GB used / " + data.disk_total + " GB total";

    document.getElementById("disk-progress").style.width =
        Math.round((data.disk_used / data.disk_total) * 100) + "%";
}


//runs the command
getMimoStatus()


//repeat every 5 seconds 
setInterval(getMimoStatus, 5000);


