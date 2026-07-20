const yargs = require("yargs");

const { hideBin } = require("yargs/helpers");

const { initRepo } = require("./controllers/init");
const { addRepo } = require("./controllers/add");
const { commitRepo } = require("./controllers/commit");
const { pullRepo } = require("./controllers/pull");
const { pushRepo } = require("./controllers/push");
const { revert } = require("./controllers/revert");

yargs(hideBin(process.argv))
  .command("init", "Initializing a new repository", {}, initRepo)
  .command(
    "add <file>",
    "add a new file to repository",
    (yargs) => {
      yargs.positional("file", {
        describe: "File to add to the staging area",
        type: "string",
      });
    },
    addRepo
  )
  .command(
    "commit <message>",
    "Commit the staging files",
    (yargs) => {
      yargs.positional("message"),
        {
          describe: "Commit message",
          type: "string",
        };
    },
    commitRepo
  )

  .command("push", " Push commits to S3", {}, pushRepo)
  .command("pull", " Pull commits from S3", {}, pullRepo)

  .command(
    "revert <commitID>",
    "Revert to a specific commit",
    (yargs) => {
      yargs.positional("commitID", {
        describe: "Commit ID to revert to ",
        type: "string",
      });
    },
    revert
  )

  .demandCommand(1, "You need to minimum one command")
  .help().argv;
