const express = require("express");
const bodyParser = require("body-parser");
const app = express();

const port = 3000;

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
  return res.status(200).json(tasks);
});

app.post("/tasks", (req, res) => {
  // Генеруємо новий унікальний ID для нового завдання
  const newId = tasks.length > 0 ? tasks[tasks.length - 1].id + 1 : 1;

  const newTask = req.body; // Отримати дані з тіла запиту
  // Додаємо новий ID до об'єкта завдання
  newTask.id = newId;

  // Виконуємо операцію створення нового завдання (наприклад, додавання до масиву)
  tasks.push(newTask);

  // Відправляємо відповідь про успішне створення нового завдання
  return res.status(201).json(newTask);
});

app.get("/tasks/:id", (req, res) => {
  const taskId = parseInt(req.params.id); // Отримати ID завдання з параметрів маршруту
  const task = tasks.find((t) => t.id === taskId); // Знайти завдання за його ID

  if (!task) {
    return res.status(404).json({ error: "Завдання не знайдено" });
  }

  return res.status(200).json(task);
});

app.put("/tasks/:id", (req, res) => {
  const taskId = parseInt(req.params.id); // Отримати ID завдання з параметрів маршруту
  const updatedTask = req.body; // Отримати оновлені дані з тіла запиту

  // Знайти індекс завдання за його ID
  const taskIndex = tasks.findIndex((task) => task.id === taskId);
  // Якщо завдання не знайдено, повернути помилку 404
  if (taskIndex === -1) {
    return res.status(404).json({ error: "Завдання не знайдено" });
  }

  // Оновити завдання, об'єднавши старі дані з новими
  tasks[taskIndex] = { ...tasks[taskIndex], ...updatedTask };

  // Повернути оновлене завдання у відповіді
  return res.status(200).json(tasks[taskIndex]);
});

app.delete("/tasks/:id", (req, res) => {
  const taskId = parseInt(req.params.id); // Отримати ID завдання з параметрів маршруту

  // Спочатку знайти індекс завдання що хочемо видалити (за його ID)
  const taskIndex = tasks.findIndex((task) => task.id === taskId);
  // Якщо завдання не знайдено, повернути помилку 404
  if (taskIndex === -1) {
    return res.status(404).json({ error: "Завдання не знайдено" });
  }

  // Видалити завдання з масиву
  tasks.splice(taskIndex, 1);

  // Повернути відповідь про успішне видалення
  return res.status(200).json({ message: "Завдання успішно видалено" });
});

app.listen(port, () => {
  console.log(`Сервер запущено на http://localhost:${port}`);
});
