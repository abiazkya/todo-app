// Tes murni untuk logika inti todo (TodoCore).
// Jalan: node test/todo-core.test.js
const assert = require("node:assert");
const TodoCore = require("../todo-core.js");

let passed = 0;
let failed = 0;
const failures = [];

function test(name, fn) {
  try {
    fn();
    passed++;
    console.log("  \u2713 " + name);
  } catch (err) {
    failed++;
    failures.push({ name, err });
    console.error("  \u2717 " + name);
    console.error("      " + (err && err.message).split("\n").join("\n      "));
  }
}

function t(name, fn) {
  test(name, fn);
}

console.log("TodoCore tests");

// -- menambah task --
t("add menambah task baru dengan teks di-trim", () => {
  const { todos, added } = TodoCore.add([], "  Beli susu  ");
  assert.strictEqual(added, true);
  assert.strictEqual(todos.length, 1);
  assert.strictEqual(todos[0].text, "Beli susu");
  assert.strictEqual(todos[0].completed, false);
});

t("add tidak menambah task kosong", () => {
  const { todos, added } = TodoCore.add([{ text: "a", completed: false }], "   ");
  assert.strictEqual(added, false);
  assert.strictEqual(todos.length, 1);
});

t("add mempertahankan task yang sudah ada", () => {
  const { todos } = TodoCore.add([{ text: "a", completed: true }], "b");
  assert.strictEqual(todos.length, 2);
  assert.strictEqual(todos[0].text, "a");
  assert.strictEqual(todos[0].completed, true);
});

// -- menandai selesai --
t("toggle membalik status completed", () => {
  const todos = [ { text: "a", completed: false } ];
  const next = TodoCore.toggle(todos, 0);
  assert.strictEqual(next[0].completed, true);
});

t("toggle bisa membalik kembali ke belum selesai", () => {
  const todos = [ { text: "a", completed: true } ];
  const next = TodoCore.toggle(todos, 0);
  assert.strictEqual(next[0].completed, false);
});

t("toggle tidak mengubah array asli (immutable)", () => {
  const todos = [ { text: "a", completed: false } ];
  TodoCore.toggle(todos, 0);
  assert.strictEqual(todos[0].completed, false);
});

t("toggle dengan index di luar rentang aman", () => {
  const todos = [ { text: "a", completed: false } ];
  assert.deepStrictEqual(TodoCore.toggle(todos, 5), todos);
  assert.deepStrictEqual(TodoCore.toggle(todos, -1), todos);
});

// -- menghapus --
t("remove menghapus task by index", () => {
  const todos = [ { text: "a", completed: false }, { text: "b", completed: false } ];
  const next = TodoCore.remove(todos, 1);
  assert.strictEqual(next.length, 1);
  assert.strictEqual(next[0].text, "a");
});

t("remove dengan index di luar rentang mengembalikan array asli", () => {
  const todos = [ { text: "a", completed: false } ];
  assert.deepStrictEqual(TodoCore.remove(todos, 9), todos);
});

// -- ringkasan --
t("count menunjukkan total & selesai", () => {
  const todos = [
    { text: "a", completed: true },
    { text: "b", completed: false },
    { text: "c", completed: true },
  ];
  const s = TodoCore.count(todos);
  assert.strictEqual(s.total, 3);
  assert.strictEqual(s.completed, 2);
  assert.strictEqual(s.active, 1);
});

console.log("");
console.log(`Hasil: ${passed} lolos, ${failed} gagal`);
if (failed > 0) {
  console.error("\nGagal:");
  for (const f of failures) console.error("  - " + f.name);
  process.exit(1);
}
