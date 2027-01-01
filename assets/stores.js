// Paste each store link between the quotes. Buttons appear on that store's date.
const amazon = { label: "Buy on Amazon", url: "https://www.amazon.com/dp/B0HYM8GM36", from: "2027-01-07" };
const others = [
  { label: "Bookshop.org", url: "", from: "2027-01-09" },
  { label: "Barnes & Noble", url: "", from: "2027-01-09" }
];
const root = document.documentElement;
const today = root.dataset.today;
const open = [amazon, ...others].filter(s => s.url && today >= s.from);
if (open.length) {
  root.dataset.mode = "buy";
  const list = document.querySelector(".picker-options");
  open.reverse().forEach(s => {
    const a = document.createElement("a");
    a.className = "picker-option"; a.href = s.url; a.textContent = s.label;
    a.target = "_blank"; a.rel = "noopener";
    list.prepend(a);
  });
}

// The universal ebook link stays; only its wording changes once the book is out.
if (today >= "2027-01-09") {
  document.querySelectorAll("[data-preorder]").forEach(a => { a.textContent = "Get the ebook"; });
}
