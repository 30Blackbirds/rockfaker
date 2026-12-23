#!/usr/bin/env node
/// <reference types="node" />
import { createInterface } from "node:readline";
import { handleLine } from "./server.js";

// stdout carries protocol messages only.
createInterface({ input: process.stdin, crlfDelay: Infinity }).on("line", (line) => {
  if (!line.trim()) return;
  const response = handleLine(line);
  if (response) process.stdout.write(`${JSON.stringify(response)}\n`);
});
