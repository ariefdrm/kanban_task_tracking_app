-- DropIndex
DROP INDEX "tasks_columnId_idx";

-- CreateIndex
CREATE INDEX "tasks_columnId_position_idx" ON "tasks"("columnId", "position");
