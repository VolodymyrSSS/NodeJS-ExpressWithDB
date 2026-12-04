const express = require("express");
const bodyParser = require("body-parser");

// Завантаження змінних середовища з файлу .env
require("dotenv").config({
  path: "./config/atlas-credentials.env",
});
// Підключення до бази даних MongoDB за допомогою Mongoose
require("./config/db");
// Імпорт моделі Task
const Task = require("./models/taskModel");

// Створення екземпляру Express
const app = express();
// Встановлення порту для сервера
const port = 3000;

app.use(bodyParser.json());

const checkExist = (task, res, err) => {
  if (!task) {
    return res.status(404).json({ message: err ?? "Завдання не знайдено" });
  }
};

const serverError = (err, res) => {
  if (err) {
    // Логування помилки для відлагодження
    console.error("Помилка сервера:", err);
    // Відправляємо відповідь з кодом помилки 500 та повідомленням про помилку
    return res.status(500).json({ error: err.message || "Помилка сервера" });
  }
};

app.get("/", (req, res) => {
  return res.send(" Привіт, Експрес!");
});

app.get("/tasks", async (req, res) => {
  try {
    // Отримати всі завдання з бази даних
    const tasks = await Task.find();

    // Відправляємо статус та список завдань у відповіді про успішне отримання завдань
    return res.status(200).json(tasks);
  } catch (error) {
    // Логування помилки для відлагодження
    console.error("Помилка при отриманні завдань:", error);
    // Відправляємо відповідь про помилку
    serverError(error, res);
  }
});

app.post("/tasks", async (req, res) => {
  try {
    const { text, isCompleted } = req.body; // Отримати дані нового завдання з тіла запиту

    // Створюємо нове завдання у базі даних
    const task = await Task.create({
      text,
      isCompleted,
    });

    // Перевіряємо, чи завдання було успішно створено, і відправляємо відповідь
    checkExist(task, res, "Не вдалося створити завдання");

    console.log("Created task:", task);

    // Відправляємо відповідь про успішне створення нового завдання
    return res.status(201).json(task);
  } catch (error) {
    // Логування помилки для відлагодження
    console.error("Помилка при створенні завдання:", error);
    // Відправляємо відповідь про помилку
    serverError(error, res);
  }
});

app.get("/tasks/:id", async (req, res) => {
  try {
    const taskId = req.params.id; // Отримати ID завдання з параметрів маршруту

    const task = await Task.findById(taskId); // Знайти завдання за його ID

    // Перевірити, чи завдання існує, і відправити відповідь
    checkExist(task, res, "Завдання не знайдено");

    // Відправляємо статус та знайдене завдання у відповіді
    return res.status(200).json(task);
  } catch (error) {
    // Логування помилки для відлагодження
    console.error("Помилка при отриманні цього завдання:", error);
    // Відправляємо відповідь про помилку
    serverError(error, res);
  }
});

app.put("/tasks/:id", async (req, res) => {
  try {
    const taskId = req.params.id; // Отримати ID завдання з параметрів маршруту
    const { text, isCompleted } = req.body; // Отримати дані з тіла запиту

    // Знайти завдання за його ID
    const task = await Task.findByIdAndUpdate(
      taskId,
      { text, isCompleted },
      { new: true },
    );

    // Перевірити, чи завдання існує, і відправити відповідь
    checkExist(task, res, "Завдання не знайдено");

    // Відправляємо статус та оновлене завдання у відповіді
    return res.status(200).json(task);
  } catch (error) {
    // Логування помилки для відлагодження
    console.error("Помилка при оновленні завдання:", error);
    // Відправляємо відповідь про помилку
    serverError(error, res);
  }
});

app.delete("/tasks/:id", async (req, res) => {
  try {
    const taskId = req.params.id; // Отримати ID завдання з параметрів маршруту

    // Знайти та видалити завдання за його ID
    const task = await Task.findByIdAndDelete(taskId);

    // Перевірити чи завдання існує, і відправити відповідь
    checkExist(task, res, "Такого завдання не знайдено");

    // Відправляємо статус та видалене завдання у відповіді
    return res.status(200).json(task);
  } catch (error) {
    // Логування помилки для відлагодження
    console.error("Помилка при видаленні завдання:", error);
    // Відправляємо відповідь про помилку
    serverError(error, res);
  }
});

app.listen(port, () => {
  console.log(`Сервер запущено на http://localhost:${port}`);
});
