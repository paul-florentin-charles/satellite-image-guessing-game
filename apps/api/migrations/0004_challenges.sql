CREATE TABLE "challenge" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"player_id" text NOT NULL,
	"mode" text NOT NULL,
	"category" text NOT NULL,
	"difficulty" text NOT NULL,
	"scoring" text NOT NULL,
	"started_at" timestamp with time zone NOT NULL,
	"finished_at" timestamp with time zone,
	"score" integer
);
--> statement-breakpoint
ALTER TABLE "game" ADD COLUMN "challenge_id" uuid;--> statement-breakpoint
ALTER TABLE "challenge" ADD CONSTRAINT "challenge_player_id_user_id_fk" FOREIGN KEY ("player_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "challenge_player_id_index" ON "challenge" USING btree ("player_id");--> statement-breakpoint
ALTER TABLE "game" ADD CONSTRAINT "game_challenge_id_challenge_id_fk" FOREIGN KEY ("challenge_id") REFERENCES "public"."challenge"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "game_challenge_id_index" ON "game" USING btree ("challenge_id");