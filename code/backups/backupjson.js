let heartbeatData = [];
let heartbeatIndex = 0;
let streams = [];
let keyPressedFlag = false;
let isClicked1 = true;
// let isClicked2 = false;
let patternIndex = 0;
let heartbeatT = 0;
let heartbeatY = 0;
let rawPulse = 0;
let particleSpeed = 10;
let dataReady = false;

function preload() {
    loadJSON(
        // "../assets/heartbeat.json",
        "../assets/heartbeat2.json",
        (data) => {
            heartbeatData = data;
            dataReady = true;
            // console.log("Loaded successfully:", heartbeatData);
        }
    );
}

function heartbeatWaveFromJSON(t, h) {
    if (!dataReady || !heartbeatData || heartbeatData.length === 0) {
        return 0;
    }
    const cycleT = t % 1;
    for (let i = 0; i < heartbeatData.length - 1; i++) {
        let a = heartbeatData[i];
        let b = heartbeatData[i + 1];
        if (cycleT >= a.t && cycleT < b.t) {
            let alpha = (cycleT - a.t) / (b.t - a.t);
            return lerp(a.value, b.value, alpha) * h;
        }
    }
    let last = heartbeatData[heartbeatData.length - 1];
    let first = heartbeatData[0];
    let alpha = (cycleT - last.t) / (1 - last.t);
    return lerp(last.value, first.value, alpha) * h;
}

function setup() {
    createCanvas(windowWidth, windowHeight);
    const layers = [
        // { lerpSpeed: 0.25, alpha: 250 },
        // { lerpSpeed: 0.22, alpha: 225 },
        // { lerpSpeed: 0.19, alpha: 200 },
        // { lerpSpeed: 0.16, alpha: 175 },
        // { lerpSpeed: 0.13, alpha: 150 },
        // { lerpSpeed: 0.09, alpha: 125 },
        // { lerpSpeed: 0.06, alpha: 100 },
        // { lerpSpeed: 0.03, alpha: 75 },

        { lerpSpeed: 0.25, alpha: 250 },
        { lerpSpeed: 0.22, alpha: 175 },
        { lerpSpeed: 0.19, alpha: 150 },
        { lerpSpeed: 0.16, alpha: 125 },
        { lerpSpeed: 0.13, alpha: 100 },
        { lerpSpeed: 0.09, alpha: 75 },
        { lerpSpeed: 0.06, alpha: 50 },
        { lerpSpeed: 0.03, alpha: 25 },
    ];
    layers.forEach((l) => {
        streams.push({
            follower: { x: width / 2, y: height / 2 },
            particles: [],
            lerpSpeed: l.lerpSpeed,
            alpha: l.alpha,
        });
    });
}

function draw() {
    background(20);
    // heartbeatT += 0.012;
    // heartbeatT += 0.01;
    heartbeatT += 0.009;
    // rawPulse = heartbeatWaveFromJSON(heartbeatT, height * 0.35);
    rawPulse = heartbeatWaveFromJSON(heartbeatT, height * 0.55);
    // heartbeatY = lerp(heartbeatY, rawPulse, 0.5);
    heartbeatY = lerp(heartbeatY, rawPulse, 0.6);

    if (patternIndex === 0) {
        streams.forEach((s, i) => {
            const speedFactor = keyPressedFlag ? 0.5 : 1;
            const speed = s.lerpSpeed * speedFactor;
            let targetX = mouseX;
            let targetY = isClicked1 ? height / 2 + heartbeatY : mouseY;
            s.follower.x = lerp(s.follower.x, targetX, speed);
            s.follower.y = lerp(s.follower.y, targetY, speed);
            s.particles.push({
                x: 0,
                y: i === 0 ? targetY : s.follower.y,
                size: 10,
                speed: particleSpeed,
            });
        });
        streams.forEach((s) => {
            for (let i = s.particles.length - 1; i >= 0; i--) {
                let p = s.particles[i];
                p.x += p.speed;
                fill(250, 0, 0, s.alpha);
                noStroke();
                circle(p.x, p.y, p.size);
                if (p.x > width) s.particles.splice(i, 1);
            }
        });
    } else if (patternIndex === 1) {
        //     //complete chaos
        streams.forEach((s, i) => {
            const speedFactor = keyPressedFlag ? 0.5 : 1;
            const speed = s.lerpSpeed * speedFactor;

            let targetX = mouseX;
            let targetY = isClicked1 ? height / 2 + heartbeatY : mouseY;

            s.follower.x = lerp(s.follower.x, targetX, speed);
            s.follower.y = lerp(s.follower.y, targetY, speed);

            const yOffset = random(-4, 4);
            const sizeRand = random(9, 12);
            const speedRand = particleSpeed + random(1, 2);

            s.particles.push({
                x: 0,
                y: (i === 0 ? targetY : s.follower.y) + yOffset,
                size: sizeRand,
                speed: speedRand,
                wobble: random(0.02, 0.05),
                wobblePhase: random(1000),
            });
        });

        streams.forEach((s) => {
            for (let i = s.particles.length - 1; i >= 0; i--) {
                let p = s.particles[i];
                p.x += p.speed;
                p.y += sin(frameCount * p.wobble + p.wobblePhase) * 0.6;

                fill(250, 0, 0, s.alpha + random(-20, 20));
                noStroke();
                circle(p.x, p.y, p.size);

                if (p.x > width) s.particles.splice(i, 1);
            }
        });
    } else if (patternIndex === 2) {
        //compromise
        streams.forEach((s, i) => {
            const speedFactor = keyPressedFlag ? 0.5 : 1;
            const speed = s.lerpSpeed * speedFactor;

            let targetX = mouseX;
            let targetY = isClicked1 ? height / 2 + heartbeatY : mouseY;

            s.follower.x = lerp(s.follower.x, targetX, speed);
            s.follower.y = lerp(s.follower.y, targetY, speed);

            let yOffset = 0;
            let sizeRand = 10;
            let speedRand = particleSpeed;
            let wobble = 0;
            let wobblePhase = 0;

            if (i !== 0) {
                yOffset = random(-10, 10);
                // yOffset = 0
                // sizeRand = random(9, 11);
                sizeRand = 10;
                speedRand = particleSpeed + random(0.2, 0.5);
                // wobble = random(0.02, 0.05);
                // wobble = random(0.02, 0.05);
                wobble = random(0.01, 0.02);
                // wobble = 0;
                wobblePhase = random(1, 50);
                // wobblePhase = 0;
            }

            s.particles.push({
                x: 0,
                y: (i === 0 ? targetY : s.follower.y) + yOffset,
                size: sizeRand,
                speed: speedRand,
                wobble: wobble,
                wobblePhase: wobblePhase,
            });
        });
    

        streams.forEach((s, i) => {
            for (let j = s.particles.length - 1; j >= 0; j--) {
                let p = s.particles[j];
                p.x += p.speed;

                if (i !== 0) {
                    p.y += sin(frameCount * p.wobble + p.wobblePhase) * 0.6;
                }

                let a = s.alpha;
                if (i !== 0) a += random(-20, 20);

                fill(250, 0, 0, a);
                noStroke();
                circle(p.x, p.y, p.size);

                if (p.x > width) s.particles.splice(j, 1);
            }
        });
    }

    stroke(isClicked1 ? color(255, 0, 0) : 255);
    noFill();
    rect(5, 5, 90, 50);

    noStroke();
    textSize(16);
    fill(255);
    text("Mouse", 25, 35);
    text("Pattern " + (patternIndex + 1), 120, 35);

    stroke(255);
    fill(255);
    text("Pattern " + (patternIndex + 1), 120, 35);
    noFill();
    rect(105, 5, 90, 50);
}

function mousePressed() {
    // if (mouseX >= 5 && mouseX <= 150 && mouseY >= 0 && mouseY <= 50) {
    //     isClicked1 = !isClicked1;
    // }

    if (mouseX >= 5 && mouseX <= 95 && mouseY >= 0 && mouseY <= 50) {
        isClicked1 = !isClicked1;
    }

    if (mouseX >= 105 && mouseX <= 195 && mouseY >= 0 && mouseY <= 50) {
        // isClicked2 = !isClicked2;
        patternIndex = (patternIndex + 1) % 3;
    }
}
