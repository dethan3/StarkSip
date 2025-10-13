import { chipiRouteHandler } from "@chipi-stack/nextjs/server";

export const POST = chipiRouteHandler({
  secretKey: process.env.CHIPI_SECRET_KEY!,
});

export const GET = chipiRouteHandler({
  secretKey: process.env.CHIPI_SECRET_KEY!,
});
