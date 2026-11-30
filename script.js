const timeline = gsap.timeline({
    defaults: {
        duration: 0.7,
        ease: "power3.out"
    }
});

timeline.from("header img", {
    opacity: 0,
    y: -25
});

timeline.from(".hero h2", {
    opacity: 0,
    y: -25
});

timeline.from(".hero p", {
    opacity: 0,
    y: -25
});

timeline.from(".download", {
    opacity: 0,
    y: -25,
    scale: 0.97
});

timeline.from("#avaiable", {
    opacity: 0,
    y: -20
});

timeline.from("#celular", {
    opacity: 0,
    y: -30,
    scale: 0.95
});

timeline.from("#cardsContainer #card", {
    opacity: 0,
    y: -20,
    stagger: 0.2
});
