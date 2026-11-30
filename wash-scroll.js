/* ============================================
   滚动联动的水粉晕染
   随滚动进度让背景色相 / 饱和度 / 虚化 / 倾角缓慢漂移
   模拟水粉颜料在湿纸上的扩散与沉淀
   ============================================ */
(function () {
  var body = document.body;
  if (!body) return;

  var doc = document.documentElement;
  var ticking = false;
  var prev = {};

  function set(name, value) {
    if (prev[name] !== value) {
      body.style.setProperty(name, value);
      prev[name] = value;
    }
  }

  function update() {
    ticking = false;
    var max = doc.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;

    // 多频叠加波形：模拟水粉不均匀扩散
    var wave1 = Math.sin(p * Math.PI * 2);
    var wave2 = Math.sin(p * Math.PI * 3.7 + 0.8);
    var wave3 = Math.cos(p * Math.PI * 1.3 + 0.4);
    var rise = Math.sin(p * Math.PI);

    // 色相偏移：靛蓝 ↔ 粉荷 之间摆动（-25° ~ +30°）
    var hue = (wave1 * 18 + wave2 * 10 + rise * 8).toFixed(2);

    // 饱和度：滚到中段最浓，像颜料刚滴入水中
    var sat = (1.05 + rise * 0.35 + wave3 * 0.08).toFixed(3);

    // 模糊度：顶部清晰 → 中段扩散 → 底部沉淀
    var blur = (28 + rise * 16 + wave2 * 4).toFixed(1);

    // 微旋转：模拟水流带动颜料
    var tilt = (wave1 * 2.2 + wave3 * 0.8).toFixed(2);

    // 缩放：扩散时略放大
    var scale = (1.10 + rise * 0.08 + wave2 * 0.02).toFixed(3);

    set('--wash-hue', hue + 'deg');
    set('--wash-sat', sat);
    set('--wash-blur', blur + 'px');
    set('--wash-tilt', tilt + 'deg');
    set('--wash-scale', scale);
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
})();
