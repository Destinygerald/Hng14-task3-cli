import open from "open";
import express from "express";
import crypto from "crypto";
import { save, clear } from "./storage.js";
import { config } from "./config.js";

export async function login() {
  const app = express();

  const state = crypto.randomBytes(8).toString("hex");
  const verifier = crypto.randomBytes(32).toString("hex");

  const challenge = crypto
    .createHash("sha256")
    .update(verifier)
    .digest("base64url");

  app.get("/callback", (req, res) => {
    save({
      access_token: req.query.access_token,
      refresh_token: req.query.refresh_token,
    });

    res.send("Login successful. You can close this tab.");
    process.exit(0);
  });

  app.listen(8787);

  const url =
    `${config.API_URL}/auth/github` +
    `?mode=cli` +
    `&state=${state}` +
    `&code_challenge=${challenge}` +
    `&code_verifier=${verifier}`;

  await open(url);
}

export function logout() {
  clear();
  console.log("Logged out");
}

export function whoami() {
  const api = require("./api");

  api
    .get("/auth/whoami")
    .then((res) => console.log(res.data))
    .catch(() => console.log("Not logged in"));
}
