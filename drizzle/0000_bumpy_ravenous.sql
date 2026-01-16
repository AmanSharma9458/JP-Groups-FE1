CREATE TABLE `faculty` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` text NOT NULL,
	`title` text NOT NULL,
	`department` text NOT NULL,
	`bio` text NOT NULL,
	`image_url` text NOT NULL,
	CONSTRAINT `faculty_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `inquiries` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`subject` text NOT NULL,
	`message` text NOT NULL,
	`type` text NOT NULL,
	`created_at` timestamp DEFAULT (now()),
	CONSTRAINT `inquiries_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `news` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` text NOT NULL,
	`content` text NOT NULL,
	`date` timestamp NOT NULL DEFAULT (now()),
	`category` text NOT NULL,
	`image_url` text NOT NULL,
	CONSTRAINT `news_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `programs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` text NOT NULL,
	`description` text NOT NULL,
	`department` text NOT NULL,
	`degree_level` text NOT NULL,
	CONSTRAINT `programs_id` PRIMARY KEY(`id`)
);
