class Circles {
  constructor(count) {
    this.count = count;
    this.running = false;
  }

  createCircle(container) {
    const startSize = Math.floor(Math.random() * 40) + 10;
    const maxSize = Math.floor(Math.random() * 200) + 80;

    const div = document.createElement("div");
    const color = `rgba(${Math.floor(Math.random() * 256)},
                        ${Math.floor(Math.random() * 256)},
                        ${Math.floor(Math.random() * 256)},
                        0.6)`;

    div.style.width = startSize + "px";
    div.style.height = startSize + "px";
    div.style.borderRadius = "50%";
    div.style.background = color;
    div.style.position = "absolute";
    div.style.left = Math.floor(Math.random() * container.offsetWidth) + "px";
    div.style.top = Math.floor(Math.random() * container.offsetHeight) + "px";
    div.style.transform = "translate(-50%, -50%)";

    container.appendChild(div);

    this.animate(div, startSize, maxSize);
  }

  animate(el, size, maxSize) {
    let currentSize = size;
    const grow = () => {
      currentSize += 2;
      el.style.width = currentSize + "px";
      el.style.height = currentSize + "px";
      if (currentSize > maxSize) {
        el.remove();
      } else {
        requestAnimationFrame(grow);
      }
    };
    requestAnimationFrame(grow);
  }

  draw_circles(targetId) {
    const container = document.getElementById(targetId);
    container.style.position = "relative";
    container.style.overflow = "hidden";
    container.style.width = "100vw";
    container.style.height = "100vh";

    this.running = true;

    const spawn = () => {
      if (!this.running) return;
      this.createCircle(container);
      setTimeout(spawn, 300);
    };

    spawn();
  }

  stop() {
    this.running = false;
  }
}