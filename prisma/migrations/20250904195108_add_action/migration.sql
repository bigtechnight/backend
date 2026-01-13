-- CreateTable
CREATE TABLE "user_game_store_actions" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "userGameStoreRoundId" TEXT,
    "actionId" TEXT NOT NULL,
    CONSTRAINT "user_game_store_actions_userGameStoreRoundId_fkey" FOREIGN KEY ("userGameStoreRoundId") REFERENCES "user_game_store_rounds" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateIndex
CREATE INDEX "user_game_store_actions_id_idx" ON "user_game_store_actions"("id");

-- CreateIndex
CREATE INDEX "user_game_store_actions_userGameStoreRoundId_idx" ON "user_game_store_actions"("userGameStoreRoundId");
