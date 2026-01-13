-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_user_game_stores" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "passive_cash" REAL NOT NULL,
    "passive_developingSpeed" REAL NOT NULL,
    "finished" BOOLEAN NOT NULL DEFAULT false,
    CONSTRAINT "user_game_stores_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_user_game_stores" ("createdAt", "id", "passive_cash", "passive_developingSpeed", "updatedAt", "userId") SELECT "createdAt", "id", "passive_cash", "passive_developingSpeed", "updatedAt", "userId" FROM "user_game_stores";
DROP TABLE "user_game_stores";
ALTER TABLE "new_user_game_stores" RENAME TO "user_game_stores";
CREATE UNIQUE INDEX "user_game_stores_userId_key" ON "user_game_stores"("userId");
CREATE INDEX "user_game_stores_id_idx" ON "user_game_stores"("id");
CREATE INDEX "user_game_stores_userId_idx" ON "user_game_stores"("userId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
