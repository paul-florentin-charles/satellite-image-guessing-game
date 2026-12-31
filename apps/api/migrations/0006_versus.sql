ALTER TABLE "game" ADD COLUMN "versus_id" uuid;--> statement-breakpoint
ALTER TABLE "game" ADD COLUMN "outcome" text;--> statement-breakpoint
ALTER TABLE "game" ADD COLUMN "opponent_score" integer;--> statement-breakpoint
CREATE INDEX "game_versus_id_index" ON "game" USING btree ("versus_id");