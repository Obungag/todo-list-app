# Todo List App (TEA + Supabase)

### Описание проекта
Интерактивный менеджер задач (Todo List), разработанный на чистом JavaScript (VanillaJS) без использования тяжелых фронтенд-фреймворков. В основу фронтенда заложена строгая декларативная архитектура The Elm Architecture (TEA/Elmish), реализующая предсказуемый однонаправленный поток данных через цикл Model-View-Update. Бэкенд-часть построена на Node.js и Express, а хранение данных реализовано в облачной СУБД Supabase (PostgreSQL).

### Стек технологий
* **Frontend:** Vanilla JavaScript, HTML5, CSS3, Архитектура TEA (Elmish)
* **Backend:** Node.js, Express.js, Cors, Dotenv
* **Database:** Supabase (Cloud PostgreSQL)

### Исходный каталог пет-проектов
Проект реализован на основе учебных материалов и спецификаций репозитория:
https://github.com


### Как запустить локально

1. **Клонируйте репозиторий:**
   ```bash
   git clone https://github.com
   cd todo-app/backend
   ```

2. **Установите зависимости:**
   ```bash
   npm install
   ```

3. **Настройте переменные окружения:**
   Создайте файл `.env` в папке `backend` и добавьте ваши ключи:
   ```env
   SUPABASE_URL=https://supabase.co
   SUPABASE_KEY=your-secret-key
   ```

4. **Запустите локальный сервер:**
   ```bash
   node server.js
   ```
