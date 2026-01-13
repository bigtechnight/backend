-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "user_balances" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "cash" REAL NOT NULL,
    "techDebt" REAL NOT NULL,
    "developingSpeed" REAL NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "user_balances_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "user_game_stores" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "passive_cash" REAL NOT NULL,
    "passive_developingSpeed" REAL NOT NULL,
    CONSTRAINT "user_game_stores_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "user_game_store_rounds" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "roundId" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "userGameStoreId" TEXT NOT NULL,
    "earned_cash" REAL NOT NULL,
    "earned_techDebt" REAL NOT NULL,
    "earned_developingSpeed" REAL NOT NULL,
    CONSTRAINT "user_game_store_rounds_userGameStoreId_fkey" FOREIGN KEY ("userGameStoreId") REFERENCES "user_game_stores" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "user_game_store_round_quiz_choices" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "userGameStoreRoundId" TEXT,
    "unitId" TEXT NOT NULL,
    CONSTRAINT "user_game_store_round_quiz_choices_userGameStoreRoundId_fkey" FOREIGN KEY ("userGameStoreRoundId") REFERENCES "user_game_store_rounds" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "user_game_store_events" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "userGameStoreRoundId" TEXT,
    "eventId" TEXT NOT NULL,
    CONSTRAINT "user_game_store_events_userGameStoreRoundId_fkey" FOREIGN KEY ("userGameStoreRoundId") REFERENCES "user_game_store_rounds" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "user_game_store_projects" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "userGameStoreRoundId" TEXT,
    "projectId" TEXT NOT NULL,
    CONSTRAINT "user_game_store_projects_userGameStoreRoundId_fkey" FOREIGN KEY ("userGameStoreRoundId") REFERENCES "user_game_store_rounds" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "users_token_key" ON "users"("token");

-- CreateIndex
CREATE INDEX "users_id_idx" ON "users"("id");

-- CreateIndex
CREATE INDEX "users_token_idx" ON "users"("token");

-- CreateIndex
CREATE UNIQUE INDEX "user_balances_userId_key" ON "user_balances"("userId");

-- CreateIndex
CREATE INDEX "user_balances_id_idx" ON "user_balances"("id");

-- CreateIndex
CREATE INDEX "user_balances_userId_idx" ON "user_balances"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "user_game_stores_userId_key" ON "user_game_stores"("userId");

-- CreateIndex
CREATE INDEX "user_game_stores_id_idx" ON "user_game_stores"("id");

-- CreateIndex
CREATE INDEX "user_game_stores_userId_idx" ON "user_game_stores"("userId");

-- CreateIndex
CREATE INDEX "user_game_store_rounds_id_idx" ON "user_game_store_rounds"("id");

-- CreateIndex
CREATE INDEX "user_game_store_rounds_roundId_idx" ON "user_game_store_rounds"("roundId");

-- CreateIndex
CREATE INDEX "user_game_store_rounds_userGameStoreId_idx" ON "user_game_store_rounds"("userGameStoreId");

-- CreateIndex
CREATE INDEX "user_game_store_round_quiz_choices_id_idx" ON "user_game_store_round_quiz_choices"("id");

-- CreateIndex
CREATE INDEX "user_game_store_round_quiz_choices_userGameStoreRoundId_idx" ON "user_game_store_round_quiz_choices"("userGameStoreRoundId");

-- CreateIndex
CREATE INDEX "user_game_store_events_id_idx" ON "user_game_store_events"("id");

-- CreateIndex
CREATE INDEX "user_game_store_events_userGameStoreRoundId_idx" ON "user_game_store_events"("userGameStoreRoundId");

-- CreateIndex
CREATE INDEX "user_game_store_projects_id_idx" ON "user_game_store_projects"("id");

-- CreateIndex
CREATE INDEX "user_game_store_projects_userGameStoreRoundId_idx" ON "user_game_store_projects"("userGameStoreRoundId");
