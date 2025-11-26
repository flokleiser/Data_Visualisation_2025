let particles = [];
let particles2 = [];
let particles3 = [];
let particles4 = [];
let particles5 = [];
let particles6 = [];
let follower2 = { x: 0, y: 0 };
let follower3 = { x: 0, y: 0 };
let follower4 = { x: 0, y: 0 };
let follower5 = { x: 0, y: 0 };
let follower6 = { x: 0, y: 0 };

let keyPressedFlag = false;

function setup() {
    createCanvas(windowWidth, windowHeight);
    follower2.x = width / 2;
    follower2.y = height / 2;
    follower3.x = width / 2;
    follower3.y = height / 2;
    follower4.x = width / 2;
    follower4.y = height / 2;
    follower5.x = width / 2;
    follower5.y = height / 2;
    follower6.x = width / 2;
    follower6.y = height / 2;
}

function draw() {
    background(20);

    if (mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
        if (!keyPressedFlag) {
            follower2.x = lerp(follower2.x, mouseX, 0.25);
            follower2.y = lerp(follower2.y, mouseY, 0.25);

            follower3.x = lerp(follower3.x, mouseX, 0.20);
            follower3.y = lerp(follower3.y, mouseY, 0.20);

            follower4.x = lerp(follower4.x, mouseX, 0.15);
            follower4.y = lerp(follower4.y, mouseY, 0.15);

            follower5.x = lerp(follower5.x, mouseX, 0.10);
            follower5.y = lerp(follower5.y, mouseY, 0.10);

            follower6.x = lerp(follower6.x, mouseX, 0.05);
            follower6.y = lerp(follower6.y, mouseY, 0.05);
        }

        else {
        // if (!keyPressedFlag) {
            follower2.x = lerp(follower2.x, mouseX, 0.15);
            follower2.y = lerp(follower2.y, mouseY, 0.15);

            follower3.x = lerp(follower3.x, mouseX, 0.10);
            follower3.y = lerp(follower3.y, mouseY, 0.10);

            follower4.x = lerp(follower4.x, mouseX, 0.05);
            follower4.y = lerp(follower4.y, mouseY, 0.05);

            follower5.x = lerp(follower5.x, mouseX, 0.025);
            follower5.y = lerp(follower5.y, mouseY, 0.025);

            follower6.x = lerp(follower6.x, mouseX, 0.02);
            follower6.y = lerp(follower6.y, mouseY, 0.02);
        }

        particles.push({
            x: 0,
            y: mouseY,
            speed: 10,
            size: 10,
        });

        particles2.push({
            x: 0,
            y: follower2.y,
            speed: 10,
            size: 10,
        });

        particles3.push({
            x: 0,
            y: follower3.y,
            speed: 10,
            size: 10,
        });

        particles4.push({
            x: 0,
            y: follower4.y,
            speed: 10,
            size: 10,
        });

        particles5.push({
            x: 0,
            y: follower5.y,
            speed: 10,
            size: 10,
        });

        particles6.push({
            x: 0,
            y: follower6.y,
            speed: 10,
            size: 10,
        });
    }

    for (let i = particles.length - 1; i >= 0; i--) {
        let p = particles[i];
        p.x += p.speed;
        fill(250, 0, 0, 250);
        noStroke();
        circle(p.x, p.y, p.size);
        if (p.x > width) {
            particles.splice(i, 1);
        }
    }

    for (let i = particles2.length - 1; i >= 0; i--) {
        let p = particles2[i];
        p.x += p.speed;
        fill(250, 0, 0,225);
        noStroke();
        circle(p.x, p.y, p.size);
        if (p.x > width) {
            particles2.splice(i, 1);
        }
    }

    for (let i = particles3.length - 1; i >= 0; i--) {
        let p = particles3[i];
        p.x += p.speed;
        fill(250, 0, 0, 200);
        noStroke();
        circle(p.x, p.y, p.size);
        if (p.x > width) {
            particles3.splice(i, 1);
        }
    }

    for (let i = particles4.length - 1; i >= 0; i--) {
        let p = particles4[i];
        p.x += p.speed;
        fill(250, 0, 0, 175);
        noStroke();
        circle(p.x, p.y, p.size);
        if (p.x > width) {
            particles4.splice(i, 1);
        }
    }

    for (let i = particles5.length - 1; i >= 0; i--) {
        let p = particles5[i];
        p.x += p.speed;
        fill(250, 0, 0, 150);
        noStroke();
        circle(p.x, p.y, p.size);
        if (p.x > width) {
            particles5.splice(i, 1);
        }
    }

    for (let i = particles6.length - 1; i >= 0; i--) {
        let p = particles6[i];
        p.x += p.speed;
        // if ()
        fill(250, 0, 0, 125);
        noStroke();
        circle(p.x, p.y, p.size);
        if (p.x > width) {
            particles6.splice(i, 1);
        }
    }
}

function keyPressed() {
    // if (keyCode === ESCAPE) {
        keyPressedFlag = true;
        console.log("Key pressed flag set to true");
    // }
}
function keyReleased() {
    keyPressedFlag = false;
    console.log("Key pressed flag set to false");
}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
}