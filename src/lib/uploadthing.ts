import { UTApi } from "uploadthing/server";
import { config } from "dotenv";
config();

export const utapi = new UTApi({
  token: process.env.UPLOADTHING_TOKEN as string,
});
