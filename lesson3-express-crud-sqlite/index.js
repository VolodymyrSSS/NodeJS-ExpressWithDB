const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const sqlite3 = require("sqlite3").verbose();

const dbName = "tasks.db";

const port = 3000;

const db = new sqlite3.Database(dbName);

let tasks = [
  {
    id: 1,
    text: "Завдання 1: створити сервер на Express",
  },
  {
    id: 2,
    text: "Завдання 2: додати маршрут до сервера",
  },
  {
    id: 3,
    text: "Завдання 3: додати обробку помилок",
  },
  {
    id: 4,
    text: "Завдання 4: додати тестування",
  },
  {
    id: 5,
    text: "Завдання 5: додати документацію",
  },
];

app.use(bodyParser.json());

app.get("/", (req, res) => {
  return res.send(" Привіт, Експрес!");
});

app.get("/tasks", (req, res) => {
  db.all("SELECT * FROM tasks", [], (err, rows) => {
    if (err) {
      return res
        .status(500)
        .json({ error: "Помилка при отриманні списку завдань" });
    }
    // Повертаємо список завдань у відповіді
    return res.status(200).json(rows);
  });
});

app.post("/tasks", (req, res) => {
  // Генеруємо новий унікальний ID для нового завдання
  const newId = tasks.length > 0 ? tasks[tasks.length - 1].id + 1 : 1;

  const newTask = req.body; // Отримати дані з тіла запиту
  // Додаємо новий ID до об'єкта завдання
  newTask.id = newId;

  // Виконуємо операцію створення нового завдання в базі даних
  db.run(
    "INSERT INTO tasks (id, text) VALUES (?, ?)",
    [newTask.id, newTask.text],
    function (err) {
      if (err) {
        return res
          .status(500)
          .json({ error: "Помилка при створенні завдання" });
      }
      // Повертаємо нове завдання у відповіді
      return res.status(201).json(newTask);
    },
  );
});

app.get("/tasks/:id", (req, res) => {
  const taskId = parseInt(req.params.id); // Отримати ID завдання з параметрів маршруту

  db.get("SELECT * FROM tasks WHERE id = ?", [taskId], (err, row) => {
    if (err) {
      return res
        .status(500)
        .json({ error: "Сталась помилка при отриманні цього завдання" });
    }
    // Повертаємо завдання у відповіді
    return res.status(200).json(row);
  });
});

app.put("/tasks/:id", (req, res) => {
  const taskId = parseInt(req.params.id); // Отримати ID завдання з параметрів маршруту
  const updatedTask = req.body; // Отримати оновлені дані з тіла запиту

  // Оновити завдання в базі даних SQLite
  db.run(
    "UPDATE tasks SET text = ? WHERE id = ?",
    [updatedTask.text, taskId],
    function (err) {
      if (err) {
        return res
          .status(500)
          .json({ error: "Помилка при оновленні завдання" });
      }
      // Повернути оновлене завдання у відповіді
      return res.status(200).json(updatedTask);
    },
  );
});

app.delete("/tasks/:id", (req, res) => {
  const taskId = parseInt(req.params.id); // Отримати ID завдання з параметрів маршруту

  db.run("DELETE FROM tasks WHERE id = ?", [taskId], function (err) {
    if (err) {
      return res
        .status(500)
        .json({ error: "Сталась помилка при видаленні завдання" });
    }

    // Повернути відповідь про успішне видалення
    return res.status(204).send();
  });
});

app.listen(port, () => {
  console.log(`Сервер запущено на http://localhost:${port}`);
});
