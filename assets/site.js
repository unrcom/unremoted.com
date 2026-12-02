// unremoted.com 共通の小さな JavaScript
// 1. 明るい・暗いの切りかえ  2. スマホのメニュー  3. メールアドレスのコピー
// JavaScript が動かなくても、ページの中身とリンクはそのまま使えます。
(function () {
  "use strict";

  // ---- 1. 明るい・暗い ------------------------------------------------
  // <head> で読み込むので、画面が描かれる前に色が決まり、ちらつきません。
  var KEY = "unremoted-theme"; // 前のサイトと同じ名前。訪問者の選択を引きつぐ
  var root = document.documentElement;

  function readSaved() {
    try {
      var v = localStorage.getItem(KEY);
      return v === "dark" || v === "light" ? v : null;
    } catch (e) {
      return null;
    }
  }

  function systemTheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function applyTheme(theme) {
    root.classList.remove("light", "dark");
    root.classList.add(theme);
    var label =
      theme === "light" ? "ダークモードに切り替え" : "ライトモードに切り替え";
    var buttons = document.querySelectorAll(".theme-toggle");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-label", label);
    }
  }

  var theme = readSaved() || systemTheme();
  root.classList.add(theme);

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme(theme);

    var toggles = document.querySelectorAll(".theme-toggle");
    for (var i = 0; i < toggles.length; i++) {
      toggles[i].addEventListener("click", function () {
        theme = theme === "light" ? "dark" : "light";
        applyTheme(theme);
        try {
          localStorage.setItem(KEY, theme);
        } catch (e) {
          /* 保存できない環境では、このページを開いている間だけ切りかわる */
        }
      });
    }

    // ---- 2. スマホのメニュー -------------------------------------------
    var openBtn = document.querySelector(".menu-toggle");
    var closeBtn = document.querySelector(".drawer-close");
    var overlay = document.querySelector(".menu-overlay");
    var drawer = document.getElementById("mobile-menu");

    function setMenu(open) {
      document.body.classList.toggle("menu-open", open);
      if (openBtn) openBtn.setAttribute("aria-expanded", open ? "true" : "false");
    }

    if (openBtn && drawer) {
      openBtn.addEventListener("click", function () {
        setMenu(!document.body.classList.contains("menu-open"));
      });
      if (closeBtn) closeBtn.addEventListener("click", function () { setMenu(false); });
      if (overlay) overlay.addEventListener("click", function () { setMenu(false); });
      var links = drawer.querySelectorAll("a");
      for (var j = 0; j < links.length; j++) {
        links[j].addEventListener("click", function () { setMenu(false); });
      }
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") setMenu(false);
      });
    }

    // ---- 3. メールアドレスのコピー（data-copy を持つボタン） ----------
    var copyBtns = document.querySelectorAll("[data-copy]");
    for (var k = 0; k < copyBtns.length; k++) {
      copyBtns[k].addEventListener("click", function (e) {
        var btn = e.currentTarget;
        var text = btn.getAttribute("data-copy");
        if (!navigator.clipboard) return; // 使えない環境では、表示のアドレスを手でコピーしてもらう
        navigator.clipboard.writeText(text).then(function () {
          btn.classList.add("copied");
          setTimeout(function () { btn.classList.remove("copied"); }, 2000);
        }, function () {});
      });
    }
  });
})();
