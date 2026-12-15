-- E-commerce domain: richer catalog, stock, sessions, payments and order snapshots.
-- Hand-written so existing rows are migrated instead of dropped.

-- New enums
CREATE TYPE "payment_method" AS ENUM ('PIX', 'CARD');
CREATE TYPE "payment_status" AS ENUM ('PENDING', 'APPROVED', 'DECLINED', 'REFUNDED', 'CANCELED');

-- Order status: map the old values to the new life cycle
CREATE TYPE "order_status_new" AS ENUM ('PENDING_PAYMENT', 'PAID', 'SHIPPED', 'DELIVERED', 'CANCELED', 'REFUNDED');
ALTER TABLE "orders" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "orders" ALTER COLUMN "status" TYPE "order_status_new" USING (
  CASE "status"::text
    WHEN 'PENDING' THEN 'PENDING_PAYMENT'
    WHEN 'COMPLETED' THEN 'DELIVERED'
    WHEN 'RETURNED' THEN 'REFUNDED'
    ELSE 'CANCELED'
  END
)::"order_status_new";
ALTER TYPE "order_status" RENAME TO "order_status_old";
ALTER TYPE "order_status_new" RENAME TO "order_status";
DROP TYPE "order_status_old";
ALTER TABLE "orders" ALTER COLUMN "status" SET DEFAULT 'PENDING_PAYMENT';

-- Instruments: stock, slug, brand and catalog details
ALTER TABLE "instruments" RENAME COLUMN "quant" TO "stock";
ALTER TABLE "instruments" ALTER COLUMN "stock" SET DEFAULT 0;
ALTER TABLE "instruments"
  ADD COLUMN "slug" VARCHAR(120),
  ADD COLUMN "brand" VARCHAR(60),
  ADD COLUMN "description" TEXT,
  ADD COLUMN "legend" TEXT,
  ADD COLUMN "specs" JSONB,
  ADD COLUMN "is_featured" BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  ADD COLUMN "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  ADD COLUMN "archived_at" TIMESTAMP(3);

-- Slug from the name (accents removed, non alphanumerics collapsed to '-');
-- brand is the word after the instrument type ("Guitarra Fender …" → "Fender").
UPDATE "instruments" SET
  "slug" = trim(both '-' from lower(regexp_replace(
    translate("name", 'áàâãäéèêëíìîïóòôõöúùûüçÁÀÂÃÄÉÈÊËÍÌÎÏÓÒÔÕÖÚÙÛÜÇ', 'aaaaaeeeeiiiiooooouuuucAAAAAEEEEIIIIOOOOOUUUUC'),
    '[^a-zA-Z0-9]+', '-', 'g'))),
  "brand" = coalesce(nullif(split_part("name", ' ', 2), ''), 'SilverHand');
ALTER TABLE "instruments" ALTER COLUMN "slug" SET NOT NULL;
ALTER TABLE "instruments" ALTER COLUMN "brand" SET NOT NULL;

-- Instrument images: the single image column becomes the first gallery image
CREATE TABLE "instrument_images" (
  "id" SERIAL NOT NULL,
  "instrument_id" INTEGER NOT NULL,
  "url" TEXT NOT NULL,
  "alt" TEXT,
  "position" INTEGER NOT NULL DEFAULT 0,
  CONSTRAINT "instrument_images_pkey" PRIMARY KEY ("id")
);
INSERT INTO "instrument_images" ("instrument_id", "url", "alt", "position")
  SELECT "id", "image", "name", 0 FROM "instruments" WHERE "image" IS NOT NULL;
ALTER TABLE "instruments" DROP COLUMN "image";

-- Users: the reset token is now stored hashed (pending plain tokens are discarded)
ALTER TABLE "users" DROP COLUMN "resetToken";
ALTER TABLE "users" RENAME COLUMN "resetTokenExpiresAt" TO "reset_token_expires_at";
ALTER TABLE "users" ADD COLUMN "reset_token_hash" TEXT;
UPDATE "users" SET "reset_token_expires_at" = NULL;

-- Sessions (refresh tokens)
CREATE TABLE "sessions" (
  "id" UUID NOT NULL,
  "user_id" UUID NOT NULL,
  "token_hash" TEXT NOT NULL,
  "expires_at" TIMESTAMP(3) NOT NULL,
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "revoked_at" TIMESTAMP(3),
  "user_agent" TEXT,
  CONSTRAINT "sessions_pkey" PRIMARY KEY ("id")
);

-- Orders: totals breakdown and delivery snapshot; no more link to the (deleted) cart
DROP INDEX "orders_cart_id_key";
ALTER TABLE "orders" DROP COLUMN "cart_id";
ALTER TABLE "orders" RENAME COLUMN "totalPrice" TO "total";
ALTER TABLE "orders"
  ADD COLUMN "subtotal" DECIMAL(10,2),
  ADD COLUMN "shipping_cost" DECIMAL(10,2) NOT NULL DEFAULT 0,
  ADD COLUMN "discount" DECIMAL(10,2) NOT NULL DEFAULT 0,
  ADD COLUMN "recipient_name" TEXT,
  ADD COLUMN "shipping_zip_code" TEXT,
  ADD COLUMN "shipping_address" TEXT,
  ADD COLUMN "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;
UPDATE "orders" o SET
  "subtotal" = o."total",
  "recipient_name" = u."name",
  "shipping_zip_code" = u."zip_code",
  "shipping_address" = u."address"
FROM "users" u WHERE u."id" = o."user_id";
ALTER TABLE "orders" ALTER COLUMN "subtotal" SET NOT NULL;
ALTER TABLE "orders" ALTER COLUMN "recipient_name" SET NOT NULL;
ALTER TABLE "orders" ALTER COLUMN "shipping_zip_code" SET NOT NULL;
ALTER TABLE "orders" ALTER COLUMN "shipping_address" SET NOT NULL;

-- Order items: copy name and image so orders never change afterwards
ALTER TABLE "order_items" RENAME COLUMN "price_at_order" TO "unit_price";
ALTER TABLE "order_items"
  ADD COLUMN "instrument_name" TEXT,
  ADD COLUMN "instrument_image" TEXT;
UPDATE "order_items" oi SET
  "instrument_name" = i."name",
  "instrument_image" = (
    SELECT img."url" FROM "instrument_images" img
    WHERE img."instrument_id" = i."id" ORDER BY img."position" LIMIT 1
  )
FROM "instruments" i WHERE i."id" = oi."instrument_id";
ALTER TABLE "order_items" ALTER COLUMN "instrument_name" SET NOT NULL;

-- Payments
CREATE TABLE "payments" (
  "id" UUID NOT NULL,
  "order_id" UUID NOT NULL,
  "method" "payment_method" NOT NULL,
  "status" "payment_status" NOT NULL DEFAULT 'PENDING',
  "amount" DECIMAL(10,2) NOT NULL,
  "installments" INTEGER NOT NULL DEFAULT 1,
  "pix_code" TEXT,
  "card_last4" VARCHAR(4),
  "provider_ref" TEXT,
  "paid_at" TIMESTAMP(3),
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "payments_pkey" PRIMARY KEY ("id")
);

-- Indexes
CREATE INDEX "instrument_images_instrument_id_idx" ON "instrument_images"("instrument_id");
CREATE UNIQUE INDEX "sessions_token_hash_key" ON "sessions"("token_hash");
CREATE INDEX "sessions_user_id_idx" ON "sessions"("user_id");
CREATE UNIQUE INDEX "payments_order_id_key" ON "payments"("order_id");
CREATE UNIQUE INDEX "instruments_slug_key" ON "instruments"("slug");
CREATE INDEX "instruments_category_idx" ON "instruments"("category");
CREATE INDEX "instruments_price_idx" ON "instruments"("price");
CREATE INDEX "orders_user_id_idx" ON "orders"("user_id");
CREATE INDEX "orders_status_idx" ON "orders"("status");

-- Foreign keys: carts, cart items and order children now cascade with their parent
ALTER TABLE "cart_items" DROP CONSTRAINT "cart_items_cart_id_fkey";
ALTER TABLE "carts" DROP CONSTRAINT "carts_user_id_fkey";
ALTER TABLE "order_items" DROP CONSTRAINT "order_items_order_id_fkey";
ALTER TABLE "instrument_images" ADD CONSTRAINT "instrument_images_instrument_id_fkey" FOREIGN KEY ("instrument_id") REFERENCES "instruments"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "sessions" ADD CONSTRAINT "sessions_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "carts" ADD CONSTRAINT "carts_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "cart_items" ADD CONSTRAINT "cart_items_cart_id_fkey" FOREIGN KEY ("cart_id") REFERENCES "carts"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "order_items" ADD CONSTRAINT "order_items_order_id_fkey" FOREIGN KEY ("order_id") REFERENCES "orders"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "payments" ADD CONSTRAINT "payments_order_id_fkey" FOREIGN KEY ("order_id") REFERENCES "orders"("id") ON DELETE CASCADE ON UPDATE CASCADE;
