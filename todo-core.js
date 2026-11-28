// Logika inti murni untuk aplikasi todo. Tidak bergantung pada DOM/localStorage,
// supaya mudah diuji dan digunakan ulang.
const TodoCore = {
  // Tambah task baru. Kembalikan { todos, added }.
  add(todos, text) {
    const clean = (text || "").trim();
    if (!clean) return { todos, added: false };
    return {
      todos: todos.concat([{ text: clean, completed: false }]),
      added: true,
    };
  },

  // Balik status completed pada index. Immutable.
  toggle(todos, index) {
    if (index < 0 || index >= todos.length) return todos;
    return todos.map((todo, i) =>
      i === index ? { ...todo, completed: !todo.completed } : todo
    );
  },

  // Hapus task by index. Immutable.
  remove(todos, index) {
    if (index < 0 || index >= todos.length) return todos;
    return todos.filter((_, i) => i !== index);
  },

  // Ringkasan: total, completed, active.
  count(todos) {
    const completed = todos.filter((t) => t.completed).length;
    return { total: todos.length, completed, active: todos.length - completed };
  },
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = TodoCore;
}
