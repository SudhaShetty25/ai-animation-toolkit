// Each preset: keyframes body, easing, default duration (seconds), iterations.
module.exports = {
  fadeIn:      { description: "Fade in",                  keyframes: "from{opacity:0}to{opacity:1}", timing: "ease-out", duration: 0.6, iterations: 1 },
  slideInLeft: { description: "Slide in from the left",   keyframes: "from{opacity:0;transform:translateX(-40px)}to{opacity:1;transform:none}", timing: "cubic-bezier(.22,1,.36,1)", duration: 0.7, iterations: 1 },
  slideInUp:   { description: "Slide up into place",      keyframes: "from{opacity:0;transform:translateY(32px)}to{opacity:1;transform:none}", timing: "cubic-bezier(.22,1,.36,1)", duration: 0.7, iterations: 1 },
  zoomIn:      { description: "Zoom in from small",       keyframes: "from{opacity:0;transform:scale(.6)}to{opacity:1;transform:scale(1)}", timing: "cubic-bezier(.34,1.56,.64,1)", duration: 0.5, iterations: 1 },
  bounce:      { description: "Bounce up and down",       keyframes: "0%,100%{transform:translateY(0)}30%{transform:translateY(-28px)}50%{transform:translateY(0)}65%{transform:translateY(-12px)}80%{transform:translateY(0)}", timing: "ease-out", duration: 0.9, iterations: 1 },
  pulse:       { description: "Gentle pulse",             keyframes: "0%,100%{transform:scale(1)}50%{transform:scale(1.1)}", timing: "ease-in-out", duration: 1, iterations: 2 },
  shake:       { description: "Shake side to side",       keyframes: "0%,100%{transform:translateX(0)}20%{transform:translateX(-10px)}40%{transform:translateX(10px)}60%{transform:translateX(-6px)}80%{transform:translateX(6px)}", timing: "ease-in-out", duration: 0.6, iterations: 1 },
  spin:        { description: "Full rotation",            keyframes: "from{transform:rotate(0)}to{transform:rotate(360deg)}", timing: "linear", duration: 1, iterations: 1 },
  float:       { description: "Slow floating motion",     keyframes: "0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}", timing: "ease-in-out", duration: 3, iterations: 2 },
  flip:        { description: "Flip around the Y axis",   keyframes: "from{transform:perspective(400px) rotateY(0)}to{transform:perspective(400px) rotateY(360deg)}", timing: "ease-in-out", duration: 0.9, iterations: 1 },
  wobble:      { description: "Wobble and settle",        keyframes: "0%,100%{transform:rotate(0)}20%{transform:rotate(-12deg)}40%{transform:rotate(9deg)}60%{transform:rotate(-5deg)}80%{transform:rotate(3deg)}", timing: "ease-in-out", duration: 0.8, iterations: 1 },
  heartbeat:   { description: "Double-beat heartbeat",    keyframes: "0%,100%{transform:scale(1)}14%{transform:scale(1.18)}28%{transform:scale(1)}42%{transform:scale(1.18)}70%{transform:scale(1)}", timing: "ease-in-out", duration: 1.2, iterations: 2 }
};
