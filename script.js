const btn = document.getElementById('runway-btn');

btn.addEventListener('mouseover', () => {
    btn.style.top = Math.random() * 90 + 'vh';
    btn.style.left = Math.random() * 90 + 'vw';
});

btn.addEventListener('click', () => {
    document.body.style.filter = "invert(1) hue-rotate(90deg)";
    alert("YOU CLICKED IT. NOW YOUR EYES WILL BLEED.")
});

setInterval(() => {
    if(Math.random() > 0.7) {
        alert("Are you still there?");
    }
}, 5000);

document.addEventListener('mousemove', (e) => {
    const cursor = document.createElement('div');
    cursor.style.position =  'absolute';
    cursor.style.left = e.pageX + 'px';
    cursor.style.top = e.pageY + 'px';
    cursor.style.pointerEvents = 'none';
    cursor.innerText = "😭";
    document.body.appendChild(cursor);
    setTimeout(() => cursor.remove(), 500);
});

const box = document.createElement('input');
box.type = 'checkbox';
box.style.position = 'absolute';
document.body.appendChild(box);

box.addEventListener('mouseover', () => {
    box.style.top = Math.random() * 80 + 'vh';
    box.style.left = Math.random() * 80 + 'vw';
})

document.addEventListener('keydown', (e) => {
    e.preventDefault();
    alert("I wouldn't press that key if I wre you!");
    document.body.style.transform = `rotate(${Math.random() * 260}deg)`;
});

const theif = document.createElement('div');
theif.innerText = "DRAG ME";
theif.style.cursor = "grab";
document.body.appendChild(theif);

theif.addEventListener('mousedown', () => {
    theif.innerText = "YOU CAN'T CATCH ME";
    theif.style.position = "fixed";
    theif.style.left = "0";
    theif.style.top = "0";
})

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        window.scrollTo(0, 0);
    }
});

function annoy() {
    alert("WAIT!");
    alert("DON'T LEAVE!");
    if(confirm("Do you like this website?")) {
        alert("LIAR!");
    } else {
        annoy();
    }
}

setInterval(() => {
    document.getElementById('overlay').style.opacity = Math.random();
}, 200);

document.addEventListener('selectstart', (e) => {
    e.preventDefault();
    alert("NICE TRY, BUT NO COPYING!");
})