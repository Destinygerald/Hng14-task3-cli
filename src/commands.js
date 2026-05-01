import { api } from "./api.js";
import Table from "cli-table3";
import ora from "ora";
import { login, logout, whoami } from "./auth.js";

export default function commands(program) {
  program.command("login").action(login);

  program.command("logout").action(logout);

  program.command("whoami").action(whoami);

  program
    .command("profiles:list")
    .option("--gender <g>")
    .option("--country <c>")
    .action(async (opts) => {
      const spin = ora("Loading profiles...").start();

      const res = await api.get("/api/profiles", {
        params: opts,
      });

      spin.stop();

      const table = new Table({
        head: ["ID", "Name", "Gender", "Age", "Country"],
      });

      res.data.data.forEach((p) => {
        table.push([p.id, p.name, p.gender, p.age, p.country_id]);
      });

      console.log(table.toString());
    });

  program.command("profiles:search <query>").action(async (query) => {
    const res = await api.get("/api/profiles/search", {
      params: { q: query },
    });

    console.table(res.data.data);
  });

  program.command("profiles:create <name>").action(async (name) => {
    const res = await api.post("/api/profiles", { name });
    console.log(res.data);
  });

  program.command("profiles:export").action(async () => {
    const res = await api.get("/api/profiles/export", {
      responseType: "stream",
    });

    const fs = require("fs");
    const file = `profiles_${Date.now()}.csv`;

    res.data.pipe(fs.createWriteStream(file));

    console.log("Saved:", file);
  });
}
