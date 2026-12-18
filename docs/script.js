
const button = document.getElementById("startButton");
const roadScene = document.getElementById("roadScene");
const road = document.querySelector(".road");
const truck = document.getElementById("truck");
const packageBox = document.getElementById("package");
const finalMessage = document.getElementById("finalMessage");

let started = false;

button.addEventListener("click", () => {

  if (started) return;
  started = true;

  const timeline = gsap.timeline();

  // 1. Button falls out of the screen
  timeline.to(button, {
    y: window.innerHeight + 200,
    rotation: 18,
    duration: 0.8,
    ease: "power3.in"
  });

  // 2. Road scene appears
  timeline.set(roadScene, {
    visibility: "visible"
  });

  timeline.to(roadScene, {
    opacity: 1,
    duration: 0.5
  });

  timeline.to(road, {
    bottom: "-20%",
    duration: 1.8,
    ease: "power2.out"
  }, "<");

  // 3. Truck appears from far away
  timeline.to(truck, {
    opacity: 1,
    scale: 0.35,
    y: -40,
    duration: 1.5,
    ease: "power2.out"
  });

  // 4. Truck approaches quickly
  timeline.to(truck, {
    scale: 2.5,
    x: 70,
    y: 30,
    rotation: 8,
    duration: 1.1,
    ease: "power3.in"
  });

  // 5. Truck drifts
  timeline.to(truck, {
    x: -90,
    rotation: -16,
    duration: 0.45,
    ease: "power2.out"
  });

  timeline.to(truck, {
    x: 0,
    rotation: 0,
    duration: 0.45,
    ease: "power2.out"
  });

  // 6. Package drops
  timeline.to(packageBox, {
    opacity: 1,
    scale: 1,
    duration: 0.2
  });

  timeline.to(packageBox, {
    y: 150,
    rotation: 25,
    duration: 0.65,
    ease: "bounce.out"
  });

  // 7. Truck moves away
  timeline.to(truck, {
    x: 500,
    opacity: 0,
    duration: 0.8,
    ease: "power2.in"
  });

  // 8. Delivered reveal
  timeline.set(finalMessage, {
    visibility: "visible"
  });

  timeline.to(finalMessage, {
    opacity: 1,
    clipPath: "inset(0 0% 0 0)",
    duration: 2,
    ease: "power2.out"
  });

});
