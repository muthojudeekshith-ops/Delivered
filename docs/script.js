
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

  // Truck stops to the left of the centred house
  const truckStop = (sceneWidth / 2) - 145;

  // Package lands directly in front of the house
  const packageX = (sceneWidth / 2) - 23;
  const packageGround = sceneHeight * 0.78;

  const tl = gsap.timeline();

  // 1. Button falls out of frame

  tl.to(button, {
    y: sceneHeight + 150,
    rotation: 15,
    duration: 0.85,
    ease: "power3.in"
  });

  // 2. House appears in the centre

  tl.to(house, {
    opacity: 1,
    y: 0,
    scale: 1,
    duration: 1.3,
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
    duration: 2.3,
    ease: "power2.out"
  });

  // 4. Truck stops

  tl.to(truck, {
    x: truckStop - 8,
    rotation: -2,
    duration: 0.25,
    ease: "power2.out"
  });

  tl.to(truck, {
    rotation: 0,
    duration: 0.25
  });

  // 5. Box drops in front of the house

  tl.set(parcel, {
    x: packageX,
    y: packageGround - 100,
    opacity: 1,
    rotation: -5
  });

  tl.to(parcel, {
    y: packageGround,
    rotation: 8,
    duration: 0.9,
    ease: "bounce.out"
  });

  // Box settles

  tl.to(parcel, {
    rotation: 0,
    y: packageGround - 4,
    duration: 0.3,
    ease: "power1.out"
  });

  // 6. Truck drives away

  tl.to(truck, {
    x: sceneWidth + 250,
    opacity: 0,
    duration: 1.8,
    ease: "power2.in"
  }, "+=0.3");

  // 7. Delivered appears

  tl.set(finalMessage, {
    visibility: "visible"
  });

  tl.to(finalMessage, {
    opacity: 1,
    duration: 1
  });

  // 8. Slow handwritten-style reveal

  tl.to(deliveredText, {
    clipPath: "inset(0 0% 0 0)",
    duration: 4.5,
    ease: "power1.inOut"
  });

  // 9. Date appears

  tl.to(dateText, {
    opacity: 1,
    y: 0,
    duration: 1.8,
    ease: "power2.out"
  }, "-=0.3");

});
