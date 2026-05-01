#!/usr/bin/env node

import { program } from "commander";
import command from "../src/commands.js";
command(program);

program.parse(process.argv);
