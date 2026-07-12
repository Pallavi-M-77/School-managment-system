# EduPortal

This project includes a PHP backend that connects the app to XAMPP MySQL.

## XAMPP setup

1. Start `Apache` and `MySQL` from the XAMPP Control Panel.
2. Open `phpMyAdmin` and import `database/eduportal.sql`.
3. Copy the repo folder `school-backend` into `C:\xampp\htdocs\school-backend`.
4. If your MySQL settings are different, update `school-backend/config.php`.
5. Run the frontend with `npm run dev`.

During development, Vite proxies `/api/*` to `http://localhost/school-backend/*`, so requests such as `/api/login.php` and `/api/db_status.php` automatically reach Apache.

## Demo login

Use any of these usernames with password `edu123`:

- `admin` as `Admin`
- `teacher` as `Teacher`
- `student` as `Student`
- `parent` as `Parent`
