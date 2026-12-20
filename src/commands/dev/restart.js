const restartCommand = async (message) => {
  fb.log.send(message.channelName, "Reiniciando...");

  // give time for the message to be sent
  await new Promise((resolve) => setTimeout(resolve, 2000));
  // docker's restart policy brings the bot back up
  process.exit(0);
};

// Command metadata
restartCommand.commandName = "restart";
restartCommand.aliases = ["restart"];
restartCommand.shortDescription = "[DEV] Reinicia o bot";
restartCommand.cooldown = 5_000;
restartCommand.cooldownType = "user";
restartCommand.permissions = ["admin"];
restartCommand.whisperable = true;
restartCommand.flags = ["dev"];
restartCommand.description = `Reinicia o Docker container do bot`;

module.exports = { restartCommand };
