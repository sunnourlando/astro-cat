CREATE TABLE `reels` (
  `id` integer PRIMARY KEY AUTOINCREMENT,
  `project_key` text NOT NULL,
  `file_name` text NOT NULL,
  `blob_key` text NOT NULL
);
