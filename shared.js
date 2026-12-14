/* SOTERIS APH — shared header interactions */
(function () {
  var bar = document.querySelector(".aph-sitebar");
  if (!bar) return;
  var actions = bar.querySelector(".aph-sitebar-actions");
  if (!actions) return;

  var back = Array.from(document.querySelectorAll("a,button")).find(function (el) {
    return !bar.contains(el) && /^voltar(?:\b|$)/i.test((el.textContent || "").trim());
  });

  if (!back) {
    back = document.createElement("a");
    back.href = "/Aula/";
    back.textContent = "Voltar";
    back.className = "aph-header-back";
    back.setAttribute("aria-label", "Voltar ao portal SOTERIS APH");
    actions.appendChild(back);
    return;
  }

  var oldParent = back.parentElement;
  back.classList.remove("aph-return-button");
  back.classList.add("aph-header-back");
  back.textContent = "Voltar";
  back.removeAttribute("style");
  back.setAttribute("aria-label", "Voltar ao portal SOTERIS APH");
  actions.appendChild(back);

  var node = oldParent;
  var wrapperNames = [
    "aph-return-wrap", "voltar-inicio", "voltar-container", "btndiv",
    "divbtn", "btn", "button-container", "button-container1"
  ];
  while (node && node !== document.body && node !== bar && node.tagName !== "MAIN") {
    var isWrapper = wrapperNames.some(function (name) { return node.classList.contains(name); });
    if (isWrapper && node.children.length === 0 && !(node.textContent || "").trim()) {
      var parent = node.parentElement;
      node.remove();
      node = parent;
    } else {
      break;
    }
  }
})();
