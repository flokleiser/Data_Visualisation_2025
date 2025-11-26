let heartbeatData = [];
let layerHeartbeats = [];
let heartbeatIndex = 0;
let streams = [];
let keyPressedFlag = false;
let isClicked1 = true;
let isClicked2 = true;
let patternIndex = 0;
let heartbeatT = 0;
let heartbeatY = 0;
let rawPulse = 0;
let particleSpeed = 10;
let dataReady = false;
let layersReady = 0;

let offsetFlag = true;

//green
// let linecolor = [144, 241, 118]

//blue
// let linecolor = [79, 173, 199]

//orange
let linecolor = [243, 178, 115]

//red
// let linecolor = [223, 114, 158]


//specify config file for each layer
const layerConfigs = [
    { file: "../assets/yellow.json", yOffset: 0, amplitude: 0.55 },

    { file: "../assets/yellow.json", yOffset: -30, amplitude: 0.45 },
    { file: "../assets/yellow.json", yOffset: -50, amplitude: 0.40 },
    { file: "../assets/yellow.json", yOffset: -70, amplitude: 0.35 },
    { file: "../assets/yellow.json", yOffset: -80, amplitude: 0.30 },
    { file: "../assets/yellow.json", yOffset: -90, amplitude: 0.25 },
    { file: "../assets/yellow.json", yOffset: -95, amplitude: 0.20 },
    { file: "../assets/yellow.json", yOffset: -100, amplitude: 0.15 },

];

function preload() {
    loadJSON(
        "../assets/heartbeat1.json",
        (data) => {
            heartbeatData = data;
            dataReady = true;
        }
    );

    layerConfigs.forEach((config, i) => {
        loadJSON(
            config.file,
            (data) => {
                layerHeartbeats[i] = data;
                layersReady++;
            }
        );
    });
}

function heartbeatWaveFromJSON(t, h, data) {
    if (!data || data.length === 0) {
        return 0;
    }
    const cycleT = t % 1;
    for (let i = 0; i < data.length - 1; i++) {
        let a = data[i];
        let b = data[i + 1];
        if (cycleT >= a.t && cycleT < b.t) {
            let alpha = (cycleT - a.t) / (b.t - a.t);
            return lerp(a.value, b.value, alpha) * h;
        }
    }
    let last = data[data.length - 1];
    let first = data[0];
    let alpha = (cycleT - last.t) / (1 - last.t);
    return lerp(last.value, first.value, alpha) * h;
}

function setup() {
    createCanvas(windowWidth * 2, windowHeight);
    const layers = [
        { lerpSpeed: 0.25, alpha: 250 },
        { lerpSpeed: 0.22, alpha: 175 },
        { lerpSpeed: 0.19, alpha: 150 },
        { lerpSpeed: 0.16, alpha: 125 },
        { lerpSpeed: 0.13, alpha: 100 },
        { lerpSpeed: 0.09, alpha: 75 },
        { lerpSpeed: 0.06, alpha: 50 },
        { lerpSpeed: 0.03, alpha: 25 },
    ];
    layers.forEach((l, i) => {
        streams.push({
            follower: { x: width / 2, y: height / 2 },
            particles: [],
            lerpSpeed: l.lerpSpeed,
            alpha: l.alpha,
            layerIndex: i,
            smoothY: height / 2,
        });
    });
}

function draw() {
    scale(0.5);
    // background(20);
    background(0, 5, 20)
    heartbeatT += random(0.009, 0.015);
    rawPulse = heartbeatWaveFromJSON(heartbeatT, height * 0.55, heartbeatData);
    heartbeatY = lerp(heartbeatY, rawPulse, 0.6);

    if (patternIndex === 0) {
        streams.forEach((s, i) => {
            const speedFactor = keyPressedFlag ? 0.5 : 1;
            const speed = s.lerpSpeed * speedFactor;
            let targetX = mouseX;
            let targetY = mouseY;

            if (isClicked1) {
                const config = layerConfigs[i];
                const layerData = layerHeartbeats[i];
                if (layerData) {
                    const layerPulse = heartbeatWaveFromJSON(
                        heartbeatT,
                        height * config.amplitude,
                        layerData
                    );
                    s.smoothY = lerp(s.smoothY, layerPulse, 0.6);
                    if (isClicked2) {
                        targetY = height / 2 + s.smoothY + config.yOffset;
                    } else {
                        targetY = height / 2 + s.smoothY;
                    }
                }
            }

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
                fill(...linecolor, s.alpha)
                noStroke();
                circle(p.x, p.y, p.size);
                if (p.x > width) s.particles.splice(i, 1);
            }
        });
    } else if (patternIndex === 1) {
        streams.forEach((s, i) => {
            const speedFactor = keyPressedFlag ? 0.5 : 1;
            const speed = s.lerpSpeed * speedFactor;

            let targetX = mouseX;
            let targetY = mouseY;

            if (isClicked1) {
                const config = layerConfigs[i];
                const layerData = layerHeartbeats[i];
                if (layerData) {
                    const layerPulse = heartbeatWaveFromJSON(
                        heartbeatT,
                        height * config.amplitude,
                        layerData
                    );
                    s.smoothY = lerp(s.smoothY, layerPulse, 0.6);
                    targetY = height / 2 + s.smoothY + config.yOffset;
                }
            }

            s.follower.x = lerp(s.follower.x, targetX, speed);
            s.follower.y = lerp(s.follower.y, targetY, speed);

            const yOffset = random(-2, 2);
            const sizeRand = 10;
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
                p.y += sin(frameCount * p.wobble + p.wobblePhase) * 0.2;
                fill(...linecolor, s.alpha + random(-20, 20))
                noStroke();
                circle(p.x, p.y, p.size);

                if (p.x > width) s.particles.splice(i, 1);
            }
        });
    } else if (patternIndex === 2) {
        streams.forEach((s, i) => {
            const speedFactor = keyPressedFlag ? 0.5 : 1;
            const speed = s.lerpSpeed * speedFactor;

            let targetX = mouseX;
            let targetY = mouseY;

            if (isClicked1) {
                const config = layerConfigs[i];
                const layerData = layerHeartbeats[i];
                if (layerData) {
                    const layerPulse = heartbeatWaveFromJSON(
                        heartbeatT,
                        height * config.amplitude,
                        layerData
                    );
                    s.smoothY = lerp(s.smoothY, layerPulse, 0.6);
                    targetY = height / 2 + s.smoothY + config.yOffset;
                }
            }

            s.follower.x = lerp(s.follower.x, targetX, speed);
            s.follower.y = lerp(s.follower.y, targetY, speed);

            let yOffset = 0;
            let sizeRand = 10;
            let speedRand = particleSpeed;
            let wobble = 0;
            let wobblePhase = 0;

            if (i !== 0) {
                yOffset = 0;
                sizeRand = 10;
                speedRand = particleSpeed + random(0.1, 0.2);
                wobble = random(0.01, 0.02);
                wobblePhase = random(1, 50);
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
                    p.y += sin(frameCount * p.wobble + p.wobblePhase) * 0.2;
                }
                fill(...linecolor, s.alpha)
                noStroke();
                circle(p.x, p.y, p.size);

                if (p.x > width) s.particles.splice(j, 1);
            }
        });
    }

    stroke(isClicked1 ? color(255, 0, 0) : 255);
    noFill();
    // rect(5, 5, 90, 50);

    // rect(105, 5, 90, 50);

    stroke(isClicked2 ? color(255, 0, 0) : 255);
    // rect(205, 5, 90, 50);

    // noStroke();
    // textSize(16);
    // fill(255);
    // text("Mouse", 25, 35);

    // stroke(255);
    // fill(255);
    // text("Pattern " + (patternIndex + 1), 115, 35);
    // noFill();

    stroke(255);
    fill(255);
    text("Offset", 225, 35);
    noFill();

    stroke(100)

    line(0, height / 2 + 150, width, height / 2 + 150);
    line(0, height / 2 + 100, width, height / 2 + 100);
    line(0, height / 2 + 50, width, height / 2 + 50);
    line(0, height / 2, width, height / 2);
    line(0, height / 2 - 50, width, height / 2 - 50);
    line(0, height / 2 - 100, width, height / 2 - 100);
    line(0, height / 2 - 150, width, height / 2 - 150);
    line(0, height / 2 - 200, width, height / 2 - 200);


}

function mousePressed() {
    // if (mouseX >= 5 && mouseX <= 95 && mouseY >= 0 && mouseY <= 50) {
    //     isClicked1 = !isClicked1;
    // }

    // if (mouseX >= 105 && mouseX <= 195 && mouseY >= 0 && mouseY <= 50) {
    //     patternIndex = (patternIndex + 1) % 3;
    // }

    if (mouseX >= 205 && mouseX <= 295 && mouseY >= 0 && mouseY <= 50) {
        isClicked2 = !isClicked2;
        console.log(isClicked2)
    }

}
