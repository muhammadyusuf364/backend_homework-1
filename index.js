import { log, readLogs } from "./logger.js";

log("App started");

setTimeout(() => {
  log("First timeout event");
}, 2000);

let count = 0;
const intervalId = setInterval(() => {
  log("Interval tick");
  count++;

  if (count === 3) {
    clearInterval(intervalId);
  }
}, 1000);

setTimeout(async () => {
  const logs = await readLogs();

  console.log("\n========== LOG FILE ==========");
  console.log(logs);
  console.log("================================\n");
}, 6000);
