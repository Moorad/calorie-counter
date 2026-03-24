CREATE TYPE "public"."quantity_unit" AS ENUM('g', 'ml');--> statement-breakpoint
CREATE TABLE "products" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "products_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"barcode" varchar(32) NOT NULL,
	"name" text NOT NULL,
	"brand" text,
	"image_url" text,
	"kcal_100g" real NOT NULL,
	"fat_100g" real,
	"carb_100g" real,
	"protein_100g" real,
	"sugar_100g" real,
	"quntity" real,
	"quantityUnit" "quantity_unit"
);
