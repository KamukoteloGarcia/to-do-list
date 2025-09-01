(function () {
  inputEl.value = "";
  save();
  render();

  clearCompletedEl.addEventListener("click", () => {
    const before = items.length;
    items = items.filter((i) => !i.done);
    if (items.length !== before) {
      save();
      render();
    }
  });

  filterBtns.forEach((btn) =>
    btn.addEventListener("click", () => setFilter(btn.dataset.filter))
  );

  // Export / Import JSON
  exportBtn.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(items, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "todos.json";
    a.click();
    URL.revokeObjectURL(url);
  });

  importBtn.addEventListener("click", () => importFile.click());
  importFile.addEventListener("change", async () => {
    const file = importFile.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const data = JSON.parse(text);
      if (Array.isArray(data)) {
        items = data
          .filter((d) => d && typeof d.text === "string")
          .map((d) => ({
            id: uid(),
            text: String(d.text).slice(0, 120),
            done: !!d.done,
            created: Date.now(),
          }));
        save();
        render();
      }
    } catch (e) {
      alert("Arquivo inválido");
    } finally {
      importFile.value = "";
    }
  });

  // Init
  load();
  render();
})();
