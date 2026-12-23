// Lightbox for the solution images on case studies. Each [data-lightbox] link
// points at the full-size file, so without this script (or on a modified click)
// it just opens that. Markup: _includes/case-study/lightbox.liquid.
(function () {
  var dialog = document.querySelector(".lightbox");
  var links = Array.from(document.querySelectorAll("a[data-lightbox]"));
  if (!dialog || !dialog.showModal || !links.length) return;

  var SWIPE = 50; // px a finger travels to change image
  var DRAG_SLOP = 5; // px the mouse can move and still count as a click
  var LARGEST_VARIANT = 1600; // px, the widest WebP optimize-images.py makes

  var stage = dialog.querySelector(".lightbox__stage");
  var image = dialog.querySelector(".lightbox__image");
  var error = dialog.querySelector(".lightbox__error");
  var title = dialog.querySelector(".lightbox__title");
  var counter = dialog.querySelector(".lightbox__counter");
  var announcer = dialog.querySelector("[data-announcer]");
  var buttons = {};
  dialog.querySelectorAll("[data-action]").forEach(function (button) {
    buttons[button.dataset.action] = button;
  });

  var index = 0;
  var opener = 0; // the image the lightbox was opened on
  var natural = { width: 0, height: 0 };
  var scale = 1; // 1 fits the stage

  function thumbnail(link) {
    return link.parentElement.querySelector("img");
  }

  function setDisabled(button, disabled) {
    button.setAttribute("aria-disabled", String(disabled));
  }

  // --- Size and zoom ---

  // The whole image in view, never blown up past its own size.
  function fitWidth() {
    return Math.min(
      natural.width,
      stage.offsetWidth,
      (stage.offsetHeight * natural.width) / natural.height
    );
  }

  // Up to actual size, and always at least twice the fitted size.
  function maxScale() {
    return Math.max(2, natural.width / fitWidth());
  }

  function layout() {
    if (!dialog.open) return;
    var known = natural.width > 0; // false only while a first load is pending
    scale = known ? Math.min(scale, maxScale()) : 1;
    var zoomed = scale > 1;
    var width = known ? fitWidth() * scale : 0;

    image.style.width = known ? width + "px" : "";
    image.style.aspectRatio = known ? natural.width + " / " + natural.height : "";

    // Lets the browser pick a sharper file as the image grows, and the
    // original once that beats the largest WebP.
    var srcset = links[index].dataset.srcset;
    var needsOriginal =
      natural.width > LARGEST_VARIANT &&
      width * window.devicePixelRatio > LARGEST_VARIANT;
    if (srcset && !needsOriginal) {
      image.sizes = Math.ceil(width) + "px";
      if (image.getAttribute("srcset") !== srcset) image.srcset = srcset;
    } else if (image.hasAttribute("srcset")) {
      image.removeAttribute("srcset");
    }

    dialog.classList.toggle("is-zoomed", zoomed);
    setDisabled(buttons["zoom-out"], !zoomed);
    setDisabled(buttons["zoom-in"], !known || scale >= maxScale());

    // A scrolling area needs a tab stop and a name; one that fits doesn't.
    if (zoomed) {
      stage.tabIndex = 0;
      stage.setAttribute("role", "group");
      stage.setAttribute("aria-label", "Zoomed image, scrollable");
    } else {
      if (document.activeElement === stage) title.focus({ preventScroll: true });
      ["tabindex", "role", "aria-label"].forEach(function (name) {
        stage.removeAttribute(name);
      });
    }
  }

  // Zooms while keeping one point of the image still: where it was clicked, or
  // the middle of the stage.
  function zoomTo(next, clientX, clientY) {
    next = Math.max(1, Math.min(next, maxScale()));
    if (!natural.width || next === scale) return;

    var box = stage.getBoundingClientRect();
    var x = clientX === undefined ? box.left + box.width / 2 : clientX;
    var y = clientY === undefined ? box.top + box.height / 2 : clientY;
    var before = image.getBoundingClientRect();
    var pointX = (x - before.left) / before.width;
    var pointY = (y - before.top) / before.height;

    scale = next;
    layout();

    var after = image.getBoundingClientRect();
    stage.scrollLeft += after.left + pointX * after.width - x;
    stage.scrollTop += after.top + pointY * after.height - y;
    announcer.textContent =
      scale === 1 ? "Zoomed out to fit" : "Zoomed to " + Math.round(scale * 100) + "%";
  }

  // --- Showing images ---

  function show(next, announce) {
    index = next;
    var link = links[index];
    var thumb = thumbnail(link);
    var name = link.dataset.title;
    var position = index + 1 + " of " + links.length;

    title.textContent = name;
    counter.textContent = position;
    setDisabled(buttons.previous, index === 0);
    setDisabled(buttons.next, index === links.length - 1);

    // Focus stays on the button that was pressed, so say what changed.
    if (announce) {
      announcer.textContent =
        position + ": " + name + (thumb.alt !== name ? ". " + thumb.alt : "");
    }

    scale = 1;
    stage.scrollTo(0, 0);
    error.hidden = true;
    image.hidden = false;
    image.alt = thumb.alt;

    // The page's copy holds the place, at the right shape, until this loads.
    // Its natural size is only a stand-in: srcset skews it.
    natural = {
      width: Number(link.dataset.width) || thumb.naturalWidth,
      height: Number(link.dataset.height) || thumb.naturalHeight,
    };
    image.removeAttribute("srcset");
    image.removeAttribute("src");
    image.style.backgroundImage = thumb.currentSrc
      ? 'url("' + thumb.currentSrc.replace(/"/g, "%22") + '")'
      : "";
    layout(); // sets srcset first, so the browser never fetches both files
    image.src = link.href;
  }

  function step(by) {
    var next = index + by;
    if (next >= 0 && next < links.length) show(next, true);
  }

  image.addEventListener("load", function () {
    image.style.backgroundImage = "";
    if (!links[index].dataset.width) {
      natural = { width: image.naturalWidth, height: image.naturalHeight };
      layout();
    }
  });

  image.addEventListener("error", function () {
    image.hidden = true;
    error.hidden = false;
    error.querySelector("a").href = links[index].href;
    announcer.textContent = "This image didn't load.";
  });

  // --- Opening and closing ---

  links.forEach(function (link, i) {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", function (event) {
      // Leave "open in new tab" and friends to the browser.
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = i;
      announcer.textContent = "";
      dialog.showModal();
      show(i, false);
      // The title, not the first button: a screen reader starts at the top.
      title.focus({ preventScroll: true });
    });
  });

  // The browser returns focus to the link that opened the lightbox. If you've
  // moved on to another image, land on that one instead.
  dialog.addEventListener("close", function () {
    if (index === opener) return;
    thumbnail(links[index]).scrollIntoView({ block: "center", behavior: "instant" });
    links[index].focus({ preventScroll: true });
  });

  // --- Controls ---

  var actions = {
    close: function () { dialog.close(); },
    previous: function () { step(-1); },
    next: function () { step(1); },
    "zoom-in": function () { zoomTo(scale * 2); },
    "zoom-out": function () { zoomTo(scale / 2); },
  };
  Object.keys(actions).forEach(function (name) {
    buttons[name].addEventListener("click", actions[name]);
  });
  if (links.length === 1) buttons.next.parentElement.hidden = true;

  // Arrow keys change image, or scroll once zoomed in. No letter or symbol
  // shortcuts: those clash with speech input (WCAG 2.1.4).
  dialog.addEventListener("keydown", function (event) {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    var x = { ArrowLeft: -1, ArrowRight: 1 }[event.key] || 0;
    var y = { ArrowUp: -1, ArrowDown: 1 }[event.key] || 0;
    if (!x && !y) return;
    if (scale > 1) stage.scrollBy({ left: x * 80, top: y * 80 });
    else if (x) step(x);
    event.preventDefault();
  });

  // --- Pointer ---

  // Mouse: drag to pan. Touch and trackpads scroll natively.
  var drag = null;
  var dragged = false;

  stage.addEventListener("pointerdown", function (event) {
    dragged = false;
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    if (scale === 1 || event.target !== image) return;
    drag = {
      x: event.clientX,
      y: event.clientY,
      left: stage.scrollLeft,
      top: stage.scrollTop,
    };
  });

  stage.addEventListener("pointermove", function (event) {
    if (!drag) return;
    var x = event.clientX - drag.x;
    var y = event.clientY - drag.y;
    if (!dragged && Math.hypot(x, y) < DRAG_SLOP) return;
    if (!dragged) {
      dragged = true;
      stage.setPointerCapture(event.pointerId);
      stage.classList.add("is-dragging");
    }
    stage.scrollLeft = drag.left - x;
    stage.scrollTop = drag.top - y;
  });

  ["pointerup", "pointercancel"].forEach(function (type) {
    stage.addEventListener(type, function () {
      drag = null;
      stage.classList.remove("is-dragging");
    });
  });

  // Click the image to zoom in on that spot, and again at full zoom to fit it.
  // Click the space around it to close.
  stage.addEventListener("click", function (event) {
    if (dragged) return;
    if (event.target === image) {
      zoomTo(scale >= maxScale() ? 1 : scale * 2, event.clientX, event.clientY);
    } else if (event.target === stage) {
      dialog.close();
    }
  });

  // Swipe between images, unless zoomed in here or with the browser's own pinch.
  var touch = null;

  stage.addEventListener(
    "touchstart",
    function (event) {
      var pinched = window.visualViewport && window.visualViewport.scale > 1.01;
      touch =
        event.touches.length === 1 && scale === 1 && !pinched
          ? { x: event.touches[0].clientX, y: event.touches[0].clientY }
          : null;
    },
    { passive: true }
  );

  stage.addEventListener("touchend", function (event) {
    if (!touch) return;
    var x = event.changedTouches[0].clientX - touch.x;
    var y = event.changedTouches[0].clientY - touch.y;
    touch = null;
    if (Math.abs(x) > SWIPE && Math.abs(x) > Math.abs(y) * 2) step(x < 0 ? 1 : -1);
  });

  if ("ResizeObserver" in window) new ResizeObserver(layout).observe(stage);
  else window.addEventListener("resize", layout);
})();
