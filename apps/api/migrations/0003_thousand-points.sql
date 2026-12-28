-- A perfect game now gives 1,000 points, whatever its scoring. It gave 30,000
-- with multipliers from 1 to 1.4, and 25,000 with the others. The parts of a
-- round, and the rounds of a game, still add up.
UPDATE "round" SET
	"score" = round("round"."score" / "scale"."by"),
	"accuracy_points" = round("round"."accuracy_points" / "scale"."by"),
	"time_bonus" = round("round"."score" / "scale"."by") - round("round"."accuracy_points" / "scale"."by")
FROM (
	SELECT "id", CASE WHEN "scoring" IN ('mixed-4', 'mixed-3', 'mixed-2') THEN 30.0 ELSE 25.0 END AS "by"
	FROM "game"
) AS "scale"
WHERE "scale"."id" = "round"."game_id" AND "round"."score" IS NOT NULL;--> statement-breakpoint
UPDATE "game" SET "score" = (
	SELECT sum("round"."score") FROM "round" WHERE "round"."game_id" = "game"."id"
)
WHERE "score" IS NOT NULL;
