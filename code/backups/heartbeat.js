let particles = [];
let particles2 = [];
let pulseIndex = 0;
let pulseSpeed = 3;

function setup() {
    createCanvas(windowWidth, windowHeight);
    background(0);
}

function draw() {
    background(0);

    if (frameCount % 3 === 0) {
        let y = height / 2;
        let pulseValue = getPulseValue(pulseIndex);
        y -= pulseValue;

        for (let i = 0; i < 3; i++) {
            particles.push({
                x: 50,
                y: y + random(-20, 20),
                vx: pulseSpeed,
                vy: 0,
                size: random(5, 10)
            });
        }

        pulseIndex += pulseSpeed;
        if (pulseIndex > 100) {
            pulseIndex = 0;
        }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
        let p = particles[i];

        p.x += p.vx;

        noStroke();
        fill(255, 0, 0);
        circle(p.x, p.y, p.size);

        if (p.x > width) {
            particles.splice(i, 1);
        }
    }

}

function getPulseValue(index) {
    if (index < 20) {
        return 0;
    } else if (index < 30) {
        return map(index, 20, 30, 0, random(-20, -70));
    } else if (index < 40) {
        return map(index, 30, 40, -20, random(80, 150));
    } else if (index < 50) {
        return map(index, 40, 50, 80, random(-30, -70));
    } else if (index < 60) {
        return map(index, 50, 60, -30, random(40, 100));
    } else if (index < 70) {
        return map(index, 60, 70, 40, 0);
    } else {
        return 0;
    }
}
