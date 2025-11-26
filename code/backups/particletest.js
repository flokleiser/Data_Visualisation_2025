let streams = []
let keyPressedFlag = false
let isClicked = true
let heartbeatT = 0
let heartbeatY = 0

// let particleSpeed = 10
let particleSpeed = 20

function heartbeatWave(t, h) {
    let phase = t % 0.8;
    if (phase < 0.1) return h * -0.35;
    if (phase < 0.3) return h * 0.45;
    if (phase < 0.5) return h * -0.25;
    // return h * 0.05 * sin(t * 60);
    return h * 0.05
}

// function heartbeatWave(t, h) {
//     let phase = t % 1
//     let v = 0
//     if (phase < 0.04) v = h * -0.2
//     else if (phase < 0.065) v = h * 2.2
//     else if (phase < 0.1) v = h * -0.55
//     else v = h * 0.06 * sin(t * 12)
//     return v
// }

function setup() {
    createCanvas(windowWidth, windowHeight)
    const layers = [
        { lerpSpeed: 0.25, alpha: 250 },
        { lerpSpeed: 0.22, alpha: 225 },
        { lerpSpeed: 0.19, alpha: 200 },
        { lerpSpeed: 0.16, alpha: 175 },
        { lerpSpeed: 0.13, alpha: 150 },
        { lerpSpeed: 0.09, alpha: 125 },
        { lerpSpeed: 0.06, alpha: 100 },
        { lerpSpeed: 0.03, alpha: 75 }
    ]
    layers.forEach(l => {
        streams.push({
            follower: { x: width / 2, y: height / 2 },
            particles: [],
            lerpSpeed: l.lerpSpeed,
            alpha: l.alpha
        })
    })
}

function draw() {
    background(20)
    heartbeatT += 0.01

    // rawPulse = heartbeatWave(heartbeatT, height * 0.35)
    // heartbeatY = lerp(heartbeatY, rawPulse, 0.2)

    rawPulse = heartbeatWave(heartbeatT, height * 0.35)
    heartbeatY = lerp(heartbeatY, rawPulse, 0.5)

    streams.forEach((s, i) => {
        const speedFactor = keyPressedFlag ? 0.5 : 1
        const speed = s.lerpSpeed * speedFactor

        let targetX = mouseX
        let targetY = isClicked1 ? height / 2 + heartbeatY : mouseY

        s.follower.x = lerp(s.follower.x, targetX, speed)
        s.follower.y = lerp(s.follower.y, targetY, speed)

        s.particles.push({
            x: 0,
            y: i === 0 ? targetY : s.follower.y,
            size: 10,
            speed: 10
        })
    })

    streams.forEach(s => {
        for (let i = s.particles.length - 1; i >= 0; i--) {
            let p = s.particles[i]
            p.x += p.speed
            fill(250, 0, 0, s.alpha)
            noStroke()
            circle(p.x, p.y, p.size)
            if (p.x > width) s.particles.splice(i, 1)
        }
    })

    stroke(255)
    fill(isClicked1 ? 0 : 255)
    rect(0, 0, 150, 50)
}

function mousePressed() {
    if (mouseX >= 0 && mouseX <= 150 && mouseY >= 0 && mouseY <= 50) {
        isClicked1 = !isClicked1
    }
}

function keyPressed() {
    keyPressedFlag = true
    console.log("key pressed")
}

function keyReleased() {
    keyPressedFlag = false
    console.log("key released")
}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight)
}
