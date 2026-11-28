// Smoke-test: jalankan script.js dengan mock DOM untuk memastikan
// tidak ada runtime error dan alur tambah/toggle/hapus bekerja.
const fs = require("node:fs");
const vm = require("node:vm");

function makeEl() {
  const el = {
    children: [],
    style: {},
    className: "",
    textContent: "",
    hidden: false,
    checked: false,
    value: "",
    type: "",
    _handlers: {},
    setAttribute() {},
    focus() {},
    addEventListener(type, fn) { this._handlers[type] = fn; },
    dispatch(type) { if (this._handlers[type]) this._handlers[type]({ preventDefault() {}, target: this }); },
    appendChild(child) { this.children.push(child); },
  };
  return el;
}

const elements = {
  "todo-form": makeEl(),
  "todo-input": makeEl(),
  "todo-list": makeEl(),
  "empty-state": makeEl(),
  "todo-count": makeEl(),
};

const storage = {};
const localStorageMock = {
  getItem: (k) => (k in storage ? storage[k] : null),
  setItem: (k, v) => { storage[k] = String(v); },
};

const documentMock = {
  getElementById: (id) => elements[id] || makeEl(),
  createElement: () => makeEl(),
};

const sandbox = {
  document: documentMock,
  localStorage: localStorageMock,
  console,
  TodoCore: require("../todo-core.js"),
};
vm.createContext(sandbox);
const source = fs.readFileSync(__dirname + "/../script.js", "utf8");

// 1. Load awal tanpa data -> tidak error, empty state tampil.
vm.runInContext(source, sandbox, { filename: "script.js" });
if (elements["empty-state"].hidden !== false) {
  throw new Error("empty-state harus tampil saat tidak ada tugas");
}

// 2. Tambah tugas.
elements["todo-input"].value = "  Beli susu  ";
elements["todo-form"].dispatch("submit");
if (elements["todo-input"].value !== "") throw new Error("input harus dikosongkan setelah tambah");
let saved = JSON.parse(storage["todos"]);
if (saved.length !== 1 || saved[0].text !== "Beli susu") {
  throw new Error("gagal tambah tugas");
}

// 3. Toggle: tandai selesai.
const li = elements["todo-list"].children[0];
if (!li) throw new Error("task tidak dirender");
const checkbox = li.children[0];
checkbox.dispatch("change");
saved = JSON.parse(storage["todos"]);
if (saved[0].completed !== true) throw new Error("gagal toggle selesai");

// 4. Hapus.
const delBtn = li.children[2];
delBtn.dispatch("click");
saved = JSON.parse(storage["todos"]);
if (saved.length !== 0) throw new Error("gagal hapus tugas");

console.log("SMOKE OK: tambah/toggle/hapus/empty-state bekerja tanpa console error.");
