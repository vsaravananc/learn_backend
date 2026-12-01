-- CreateTable
CREATE TABLE "tb_refresh_token" (
    "refresh_id" SERIAL NOT NULL,
    "refresh_toke" TEXT NOT NULL,

    CONSTRAINT "tb_refresh_token_pkey" PRIMARY KEY ("refresh_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "tb_refresh_token_refresh_toke_key" ON "tb_refresh_token"("refresh_toke");
