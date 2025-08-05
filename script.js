function updateTime() {
    const now = new Date();

    let h = now.getHours();
    let m = now.getMinutes();
    let s = now.getSeconds();

    // adding leading zeros 
h = h < 10  ? "0" + h : h;
m = m < 10  ? "0" + m : m;
s = s < 10  ? "0" + s : s;

const timeString = `${h}:${m}:${s}`;

document.getElementById("time").innerText = timeString

}

setInterval(updateTime, 1000) ;