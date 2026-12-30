async function getMimoStatus() {
    //To grab the data from /api/status and store in data variable//
    const response = await fetch("/api/status");
    const data = await response.json();
    //To grab the name and version variable and changing it according to the value of backend server//
   /* document.getElementById("mimo-name").textContent = data.name;
    document.getElementById("mimo-version").textContent = data.version; */
    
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

async function getDockerContainers() {
    const response = await fetch("/api/docker");

    // Grab the Docker HTML element
    const containerArea = document.getElementById("docker-containers");

    if (!response.ok) {
        containerArea.textContent = "Docker monitoring available on Raspberry Pi";
        return;
    }

    const containers = await response.json();

    containerArea.innerHTML = "";

    containers.forEach(container => {
        const containerElement = document.createElement("p");

        containerElement.textContent =
            `${container.name} - ${container.status}`;

        containerArea.appendChild(containerElement);
    });
}

// MIMO expressions
const mimoExpressions = [
    {
        face: "AWAKE.png",
        message: "Hello! I'm MIMO."
    },
    {
        face: "HAPPY.png",
        message: "Everything looks good!"
    },
    {
        face: "BORED.png",
        message: "Nothing interesting happening..."
    }
];

let currentExpression = 0;

function changeMimoExpression() {
    console.log("Mimo expression changed!")
    const expression = mimoExpressions[currentExpression];

    const faceElement = document.getElementById("mimo-expression");

        faceElement.style.opacity = 0;

        setTimeout(() => {
            faceElement.src = "/static/faces/" + expression.face;
            faceElement.style.opacity = 1;
        }, 300);

    document.getElementById("mimo-message").textContent =
        expression.message;

    currentExpression++;

    if (currentExpression >= mimoExpressions.length) {
        currentExpression = 0;
    }
}

//runs the command
getMimoStatus();
getDockerContainers();
changeMimoExpression();


//repeat every 5 seconds and 10 seconds
setInterval(getMimoStatus, 5000);
setInterval(getDockerContainers, 10000);
setInterval(changeMimoExpression, 5000);


