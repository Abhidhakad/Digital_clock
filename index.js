
const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");
const centerX = canvas.width / 2;
const centerY = canvas.height / 2;


const radius = 180;


let timezone = 'local';

function getTime() {
    let now = new Date();

    if (timezone === 'UTC') {
        now = new Date(now.toUTCString());
    } else if (timezone === 'New York') {
        // New York is UTC-4 (EDT)
        now = new Date(now.getTime() + (now.getTimezoneOffset() + 240) * 60000);
    } else if (timezone === 'London') {
        // London is UTC+0 (GMT)
        now = new Date(now.getTime() + (now.getTimezoneOffset()) * 60000);
    } else if (timezone === 'Tokyo') {
        // Tokyo is UTC+9
        now = new Date(now.getTime() + (now.getTimezoneOffset() - 540) * 60000);
    }
    return now;
}

function drawClock() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.fillStyle = "#fff";
    ctx.fill();
    ctx.lineWidth = 8;
    ctx.strokeStyle = "#333";
    ctx.stroke();
    ctx.closePath();


    ctx.fillStyle = "#333";
    ctx.font = "24px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (let num = 1; num <= 12; num++) {
        let angle = (num * Math.PI) / 6 - Math.PI / 2;
        let x = centerX + Math.cos(angle) * (radius - 40);
        let y = centerY + Math.sin(angle) * (radius - 40);
        ctx.fillText(num.toString(), x, y);
    }


    const now = getTime();
    const sec = now.getSeconds();
    const min = now.getMinutes();
    const hour = now.getHours() % 12;


    let hourAngle = (hour + min / 60) * (Math.PI / 6) - Math.PI / 2;
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(centerX + Math.cos(hourAngle) * (radius - 90),
        centerY + Math.sin(hourAngle) * (radius - 90));
    ctx.lineWidth = 8;
    ctx.strokeStyle = "#000";
    ctx.stroke();
    ctx.closePath();


    let minAngle = (min + sec / 60) * (Math.PI / 30) - Math.PI / 2;
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(centerX + Math.cos(minAngle) * (radius - 60),
        centerY + Math.sin(minAngle) * (radius - 60));
    ctx.lineWidth = 5;
    ctx.strokeStyle = "#000";
    ctx.stroke();
    ctx.closePath();


    let secAngle = sec * (Math.PI / 30) - Math.PI / 2;
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(centerX + Math.cos(secAngle) * (radius - 40),
        centerY + Math.sin(secAngle) * (radius - 40));
    ctx.lineWidth = 2;
    ctx.strokeStyle = "red";
    ctx.stroke();
    ctx.closePath();


    ctx.beginPath();
    ctx.arc(centerX, centerY, 8, 0, 2 * Math.PI);
    ctx.fillStyle = "#000";
    ctx.fill();
    ctx.closePath();
}


function switchTimeZone(tz) {
    timezone = tz;
    drawClock(); // immediately update clock
}

setInterval(drawClock, 1000);
drawClock();

