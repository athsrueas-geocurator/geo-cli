#!/usr/bin/env node
import { Command } from "commander";
import { spacesList } from "./commands/spaces.js";

const program = new Command();

program
    .name("geo")
    .description("CLI for browsing Geo Knowledge Graph and publishing to Geo")
    .version("0.1.0");

program
    .command("spaces")
    .description("Work with spaces")
    .command("list")
    .description("List spaces")
    .option("-n, --first <number>", "How many spaces to fetch", "25")
    .action(async (opts) => {
        const first = Number(opts.first);
        if (!Number.isInteger(first) || first <= 0) {
            console.error("Error: --first must be a positive integer");
            process.exit(1);
        }

        const spaces = await spacesList({ first });

        console.log(`Got ${spaces.length} spaces:\n`);
        for (const s of spaces) {
            console.log(`${s.id}  [${s.type}]`);
        }
    });

program.parseAsync(process.argv);