
const button = document.getElementById("startButton");
const house = document.getElementById("house");
const truck = document.getElementById("truck");
const parcel = document.getElementById("parcel");
const finalMessage = document.getElementById("finalMessage");
const deliveredText = document.querySelector(".delivered-text");
const dateText = document.querySelector(".final-message p");

let started = false;

button.addEventListener("click", () => {

  if (started) return;
  started = true;

  const sceneWidth = window.innerWidth;
  const sceneHeight = window.innerHeight;

  // Truck stopping position
  const truckStop = sceneWidth * 0.43;

  const tl = gsap.timeline();

  // 1. Button drops out of the screen

  tl.to(button, {
    y: sceneHeight + 150,
    rotation: 15,
    duration: 0.85,
    ease: "power3.in"
  });

  // 2. House appears

  tl.to(house, {
    opacity: 1,
    y: 0,
    scale: 1,
    duration: 1.1,
    ease: "power2.out"
  });

  // 3. Truck enters from the left

  tl.set(truck, {
    opacity: 1,
    x: -250,
    rotation: 0
  });

  tl.to(truck, {
    x: truckStop,
    duration: 2.1,
    ease: "power2.out"
  });

  // 4. Truck slows down

  tl.to(truck, {
    x: truckStop - 12,
    rotation: -2,
    duration: 0.25,
    ease: "power2.out"
  });

  tl.to(truck, {
    rotation: 0,
    duration: 0.2
  });

  // 5. Package appears and drops

  tl.set(parcel, {
    x: truckStop + 38,
    y: sceneHeight * 0.60,
    opacity: 1,
    rotation: 0
  });

  tl.to(parcel, {
    y: sceneHeight * 0.60 + 105,
    rotation: 12,
    duration: 0.65,
    ease: "bounce.out"
  });

  // Small settling movement

  tl.to(parcel, {
    y: sceneHeight * 0.60 + 100,
    rotation: 0,
    duration: 0.18,
    ease: "power1.out"
  });

  // 6. Truck drives away

  tl.to(truck, {
    x: sceneWidth + 250,
    opacity: 0,
    duration: 1.5,
    ease: "power2.in"
  }, "+=0.25");

  // 7. Delivered appears

  tl.set(finalMessage, {
    visibility: "visible"
  });

  tl.to(finalMessage, {
    opacity: 1,
    duration: 0.4
  });

  // Letter reveal

  tl.to(deliveredText, {
    clipPath: "inset(0 0% 0 0)",
    duration: 2.2,
    ease: "power1.inOut"
  });

  // Date appears underneath

  tl.to(dateText, {
    opacity: 1,
    y: 0,
    duration: 1,
    ease: "power2.out"
  }, "-=0.5");

});
