// input.js — Turkey Run: Thanksgiving Escape
// One job: keyboard + mouse state, and the "pressed this frame" edges the game reads.
// Keys: arrows/WASD move, Space jumps, Shift sprints, S/Down hides, Enter starts,
// R restarts, P pauses, M mutes. Mouse: click the on-screen buttons.

const Input = {
  keys: {},
  pressed: {}, // keys that went down since the last frame was consumed
  mouseX: 0,
  mouseY: 0,
  clicked: false, // a click that happened since the last frame was consumed
  clickedX: 0,
  clickedY: 0,

  init(canvas) {
    window.addEventListener('keydown', (e) => {
      const k = e.key.toLowerCase();
      if ([' ', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) e.preventDefault();
      if (!this.keys[k]) this.pressed[k] = true;
      this.keys[k] = true;
      Sound.ensure();
    });
    window.addEventListener('keyup', (e) => {
      this.keys[e.key.toLowerCase()] = false;
    });
    canvas.addEventListener('mousemove', (e) => {
      const r = canvas.getBoundingClientRect();
      this.mouseX = (e.clientX - r.left) * (canvas.width / r.width);
      this.mouseY = (e.clientY - r.top) * (canvas.height / r.height);
    });
    canvas.addEventListener('mousedown', (e) => {
      const r = canvas.getBoundingClientRect();
      this.clickedX = (e.clientX - r.left) * (canvas.width / r.width);
      this.clickedY = (e.clientY - r.top) * (canvas.height / r.height);
      this.clicked = true;
      Sound.ensure();
    });
    window.addEventListener('blur', () => {
      this.keys = {};
    });
  },

  down(...names) {
    return names.some((n) => !!this.keys[n]);
  },

  // True once per physical key press; consumed at the end of each frame.
  hit(...names) {
    return names.some((n) => !!this.pressed[n]);
  },

  // True once per click; consumed at the end of each frame.
  clickIn(x, y, w, h) {
    if (!this.clicked) return false;
    return this.clickedX >= x && this.clickedX <= x + w && this.clickedY >= y && this.clickedY <= y + h;
  },

  endFrame() {
    this.pressed = {};
    this.clicked = false;
  },
};
