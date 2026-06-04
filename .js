gsap.to(hr, 0.5, {
    rotation: getHrRotation,
    transformOrigin: "50% 50%",
    ease: "none",
    onComplete: function () {

        if (gsap.getProperty(hr, "rotation") >= 360)
            gsap.set(hr, {
                rotation: 0,
                transformOrigin: "50% 50%"
            });

        this.invalidate().delay(5).restart(true);
    }
});

gsap.to(sec, 0.5, {
    rotation: geSecRotation,
    transformOrigin: "50% 50%",
    ease: "bounce",
    onComplete: function () {

        setTimeSec();

        if (gsap.getProperty(sec, "rotation") >= 360)
            gsap.set(sec, {
                rotation: 0,
                transformOrigin: "50% 50%"
            });

        this.invalidate().delay(0).restart(true);
    }
});

let tg0 = gsap.timeline({
    repeat: -1,
    repeatDelay: 5,
    defaults: {
        duration: 0.5,
        ease: "power1.out"
    }
})
.to("#face", {
    morphSVG: "#face02",
    repeat: 4,
    yoyo: true,
    onComplete() {
        tg0.repeatDelay(gsap.utils.random(4, 8, 0.25));
    }
});

let tg1 = gsap.timeline({
    repeat: -1,
    repeatDelay: 5,
    defaults: {
        duration: 1.5,
        ease: "bounce"
    }
})
.delay(1)
.call(() => {
    let rotation = parseFloat(
        gsap.getProperty(sec, "rotation").toFixed(1)
    );

    if ((rotation > 30 && rotation < 150) ||
        (rotation > 210 && rotation < 330)) {

        gsap.timeline({
            repeat: 0,
            defaults: {
                duration: 0.25,
                ease: "bounce.in"
            }
        })
        .to("#hand-sec", { morphSVG: "#handSec02" })
        .to("#hand-sec", { morphSVG: "#handSec01" });
    }
})
.set(sec, {
    onComplete() {
        tg1.repeatDelay(gsap.utils.random(6, 10, 0.25));
        tg1.delay(0);
    }
});