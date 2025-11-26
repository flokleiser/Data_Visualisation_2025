// let particles = [];
// let particles2 = [];
// let particles3 = [];
// let particles4 = [];
// let mouseHistory = [];

// function setup() {
//     createCanvas(windowWidth, windowHeight);
// }

// function draw() {
//     background(20);

//     if (mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
//         particles.push({
//             x: 0,
//             y: mouseY,
//             speed: 10,
//             size: 10,
//         });


//     }

//     for (let i = particles.length - 1; i >= 0; i--) {
//         let p = particles[i];

//         p.x += p.speed;

//         fill(100, 150, 255, p.alpha);
//         noStroke();
//         circle(p.x, p.y, p.size);

//         if (p.x > width) {
//             particles.splice(i, 1);
//         }
//     }
// }