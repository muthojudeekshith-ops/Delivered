
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body {
  width: 100%;
  height: 100%;
  overflow: hidden;
  font-family: Arial, sans-serif;
  background: #fff;
}

.scene {
  position: relative;
  width: 100%;
  height: 100vh;
  height: 100dvh;
  overflow: hidden;
  background: #fff;
}

/* INITIAL BUTTON */

.truck-button {
  position: absolute;
  z-index: 10;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 175px;
  padding: 15px 20px;
  border: none;
  border-radius: 14px;
  background: #2B3044;
  color: white;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: background .3s;
}

.truck-button:active {
  background: #6D58FF;
}

.truck-button.fall {
  pointer-events: none;
}

/* ROAD SCENE */

.road-scene {
  position: absolute;
  inset: 0;
  opacity: 0;
  visibility: hidden;
  perspective: 700px;
}

.road {
  position: absolute;
  width: 100%;
  height: 120%;
  left: 0;
  bottom: -100%;
  background: #303039;
  transform-origin: bottom center;
  transform: rotateX(72deg);
  border-left: 5px solid #e6d8bb;
  border-right: 5px solid #e6d8bb;
  overflow: hidden;
}

.road-line {
  position: absolute;
  width: 8px;
  height: 100%;
  left: 50%;
  transform: translateX(-50%);
  background: repeating-linear-gradient(
    to bottom,
    #fff 0px,
    #fff 55px,
    transparent 55px,
    transparent 105px
  );
}

/* TRUCK */

.truck {
  position: absolute;
  z-index: 5;
  width: 100px;
  height: 58px;
  left: 50%;
  top: 58%;
  transform: translate(-50%, -50%) scale(.12);
  transform-origin: center;
  opacity: 0;
}

.truck .wheel {
  position: absolute;
  width: 16px;
  height: 16px;
  bottom: 0;
  left: 14px;
  border-radius: 50%;
  background: #2B3044;
  box-shadow: 57px 0 #2B3044;
  border: 4px solid #646B8C;
}

.truck .back {
  position: absolute;
  width: 62px;
  height: 38px;
  bottom: 12px;
  left: 0;
  border-radius: 3px;
  background: linear-gradient(
    90deg,
    #362A89 0%,
    #6D58FF 100%
  );
}

.truck .front {
  position: absolute;
  width: 38px;
  height: 31px;
  bottom: 12px;
  left: 61px;
  background: #A6ACCD;
  clip-path: polygon(0 0, 70% 0, 100% 45%, 100% 100%, 0 100%);
}

.truck .front::before {
  content: "";
  position: absolute;
  width: 15px;
  height: 12px;
  top: 4px;
  left: 12px;
  background: #2B3044;
  border-radius: 2px;
}

.truck .box {
  position: absolute;
  width: 23px;
  height: 23px;
  left: 18px;
  bottom: 50px;
  background: #DCB97A;
  border: 2px solid #B89B66;
  opacity: 0;
  transform: scale(.6);
}

.truck .box::before {
  content: "";
  position: absolute;
  width: 100%;
  height: 3px;
  top: 8px;
  background: #B89B66;
}

/* FINAL TEXT */

.final-message {
  position: absolute;
  z-index: 20;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  color: #B51E60;
  font-family: "Brush Script MT", cursive;
  font-size: clamp(55px, 12vw, 110px);
  white-space: nowrap;
  opacity: 0;
  visibility: hidden;
  clip-path: inset(0 100% 0 0);
}

@media (max-width: 600px) {
  .truck {
    top: 58%;
  }

  .road {
    border-left-width: 3px;
    border-right-width: 3px;
  }
}
