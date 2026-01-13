-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_user_game_store_rounds" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "roundId" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "userGameStoreId" TEXT NOT NULL,
    "start_cash" REAL NOT NULL DEFAULT 0,
    "start_techDebt" REAL NOT NULL DEFAULT 0,
    "start_developingSpeed" REAL NOT NULL DEFAULT 0,
    "earned_cash" REAL NOT NULL,
    "earned_techDebt" REAL NOT NULL,
    "earned_developingSpeed" REAL NOT NULL,
    CONSTRAINT "user_game_store_rounds_userGameStoreId_fkey" FOREIGN KEY ("userGameStoreId") REFERENCES "user_game_stores" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_user_game_store_rounds" ("createdAt", "earned_cash", "earned_developingSpeed", "earned_techDebt", "id", "roundId", "updatedAt", "userGameStoreId") SELECT "createdAt", "earned_cash", "earned_developingSpeed", "earned_techDebt", "id", "roundId", "updatedAt", "userGameStoreId" FROM "user_game_store_rounds";
DROP TABLE "user_game_store_rounds";
ALTER TABLE "new_user_game_store_rounds" RENAME TO "user_game_store_rounds";
CREATE INDEX "user_game_store_rounds_id_idx" ON "user_game_store_rounds"("id");
CREATE INDEX "user_game_store_rounds_roundId_idx" ON "user_game_store_rounds"("roundId");
CREATE INDEX "user_game_store_rounds_userGameStoreId_idx" ON "user_game_store_rounds"("userGameStoreId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
