# Database schema

The application targets MySQL/MariaDB. `config/db.js` creates initial tables and applies idempotent migrations when the server starts. In production, provision the database first and set `DB_AUTO_CREATE_DATABASE=false`. The configured database user still needs permissions to create and alter application tables during startup. The session store creates its own `sessions` table.

| Table | Important columns | Purpose and relationships |
| --- | --- | --- |
| `users` | `id` INT UNSIGNED PK; `full_name` VARCHAR(80); `email` VARCHAR(254) UNIQUE; `unique_id` VARCHAR(32) UNIQUE; `password` VARCHAR(255) hash; `role` VARCHAR(16); `verification_status` VARCHAR(16); `profile_image` VARCHAR(80); `created_at` DATETIME | Account identity, role, verification, and profile metadata. Passwords are bcrypt hashes. Profile image stores an opaque object key, not image bytes. |
| `maintenance_requests` | `id` INT UNSIGNED PK; `title` VARCHAR(100); `category` VARCHAR(40); `building` VARCHAR(80); `room` VARCHAR(40); `priority` VARCHAR(16); `description` VARCHAR(2000); `status` VARCHAR(16); `created_by` INT UNSIGNED FK; `assigned_to` INT UNSIGNED nullable FK; `report_image`, `before_image`, `after_image` VARCHAR(80) nullable; `due_at`, `created_at`, `updated_at` DATETIME | Reporter-owned maintenance report, optional assignment, deadline, and opaque object keys for evidence. |
| `request_updates` | `id` INT UNSIGNED PK; `request_id` INT UNSIGNED FK; `user_id` INT UNSIGNED FK; `status` VARCHAR(16); `note` VARCHAR(240); `created_at` DATETIME | Attributed request timeline. Request deletion cascades to its updates. |
| `technician_categories` | `user_id` INT UNSIGNED FK; `category` VARCHAR(40); composite PK (`user_id`, `category`) | Technician specialty assignments. User deletion cascades to specialties. |
| `request_feedback` | `id` INT UNSIGNED PK; `request_id` INT UNSIGNED UNIQUE FK; `user_id` INT UNSIGNED FK; `rating` TINYINT UNSIGNED; `comment` VARCHAR(1000); `created_at`, `updated_at` DATETIME | One reporter review per request. Request deletion cascades to its review. |
| `sessions` | `session_id` primary key; `expires`; `data` | Persistent Express session payloads and expiry, managed by the MySQL session store. |

Important indexes include unique email and campus ID, request status/location, reporter/date, SLA status/deadline, and request timeline/date. Foreign keys associate requests with reporters and assigned technicians, updates with request/user, specialties with users, and feedback with its request/reviewer.

Image bytes live outside MySQL in private storage. Image-key columns contain UUID filenames that are also S3 object keys. Do not store credentials or public image URLs in these columns.

For schema changes, update the DDL/migration logic in `config/db.js`, make the migration safe to rerun, verify it using the isolated tests and a disposable MySQL database, then deploy. Back up the production database before changes that transform or remove data.
