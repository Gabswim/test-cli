#!/usr/bin/env node
import yargs from "yargs/yargs";
import { hideBin } from "yargs/helpers";

import { AddCommand } from "./AddCommand";

yargs(hideBin(process.argv))
  .command(AddCommand)
  .demandCommand()
  .strictCommands()
  .help()
  .parse();


