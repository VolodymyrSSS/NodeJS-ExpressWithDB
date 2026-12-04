const mongoose = require("mongoose");

/* Підключення до бази даних MongoDB за допомогою Mongoose і використання
 змінної середовища для URI підключення. Тут можна використовувати dotenv
 для завантаження змінних середовища з файлу .env. Так одразу можна побачити,
 чи успішно підключився Atlas. Обов'язково  встановити пакет dotenv  типу
 npm install dotenv в залежності (dependencies).
*/

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

// можна більш простіше типу:
// mongoose.connect(process.env.MONGODB_URI);
// цього достатньо, щоб підключитися до бази даних після встановлення пакету
// dotenv після 7 версії.
