import { SlashCommandBuilder } from "@discordjs/builders";
import { MessageFlags } from "discord.js";
import { interactionReply } from "ewilib";

import {
  addBlacklist,
  getBlacklist,
  isBlacklistedUser,
  parseIdsIntoPings,
  removeBlacklist,
} from "../helpers/index.js";
import { PERSONALITY } from "../classes/personality.js";

const command = new SlashCommandBuilder()
  .setName(PERSONALITY.getPersonality().blacklist.name)
  .setDescription(PERSONALITY.getPersonality().blacklist.description)
  .setDefaultMemberPermissions(0x0000010000000000)
  .addSubcommand((subcommand) =>
    subcommand // add subcommand => add a user to the blacklist
      .setName(PERSONALITY.getPersonality().blacklist.add.name)
      .setDescription(PERSONALITY.getPersonality().blacklist.add.description)
      .addUserOption((option) =>
        option
          .setName(PERSONALITY.getPersonality().blacklist.add.userOption.name)
          .setDescription(
            PERSONALITY.getPersonality().blacklist.add.userOption.description,
          )
          .setRequired(true),
      ),
  )
  .addSubcommand((subcommand) =>
    subcommand // remove subcommand => remove a user from the blacklist
      .setName(PERSONALITY.getPersonality().blacklist.remove.name)
      .setDescription(PERSONALITY.getPersonality().blacklist.remove.description)
      .addUserOption((option) =>
        option
          .setName(
            PERSONALITY.getPersonality().blacklist.remove.userOption.name,
          )
          .setDescription(
            PERSONALITY.getPersonality().blacklist.remove.userOption
              .description,
          )
          .setRequired(true),
      ),
  )
  .addSubcommand((subcommand) =>
    subcommand //get subcommand => returns the current blacklist state
      .setName(PERSONALITY.getPersonality().blacklist.get.name)
      .setDescription(PERSONALITY.getPersonality().blacklist.get.description)
      .addUserOption((option) =>
        option
          .setName(PERSONALITY.getPersonality().blacklist.get.userOption.name)
          .setDescription(
            PERSONALITY.getPersonality().blacklist.get.userOption.description,
          )
          .setRequired(false),
      ),
  );

const action = async (interaction) => {
  const MAX_MESSAGE_LENGTH = 2000;
  const db = interaction.client.db;

  const whichCommand = interaction.options.getSubcommand();
  const bPerso = PERSONALITY.getPersonality().blacklist;
  let toAdd;
  let toRemove;
  let res;
  switch (whichCommand) {
    case bPerso.add.name:
      toAdd = interaction.options.getUser(bPerso.add.userOption.name).id; // get user ID
      res = addBlacklist(db, toAdd);
      if (res) {
        console.log(
          `${interaction.options.getUser(bPerso.add.userOption.name).username} a été ajouté.e à la blacklist par ${interaction.user.username}`,
        );
        await interactionReply(interaction, bPerso.add.response_pos);
      } else {
        await interactionReply(interaction, bPerso.add.response_neg);
      }
      break;

    case bPerso.get.name:
      //user specified an id to check
      if (interaction.options.getUser(bPerso.get.userOption.name) != null) {
        await interactionReply(
          interaction,
          isBlacklistedUser(
            db,
            interaction.options.getUser(bPerso.get.userOption.name).id,
          )
            ? bPerso.get.userOption.response_pos //user is in blacklist
            : bPerso.get.userOption.response_neg, //user is not in blacklist
        );
      } else {
        const allIds = getBlacklist(db).reduce((acc, element) => {
          return [...acc, element];
        }, []); // [] est la valeur initiale de acc
        if (allIds.length == 0) {
          await interactionReply(interaction, bPerso.get.response_null);
        } else {
          if (
            (bPerso.get.response + parseIdsIntoPings(allIds, "\n")).length <=
            MAX_MESSAGE_LENGTH
          ) {
            await interactionReply(
              interaction,
              bPerso.get.response + parseIdsIntoPings(allIds, "\n"),
            );
          } else {
            // This assumes that the personality message is not too long on its own and sends the initial response
            await interactionReply(interaction, bPerso.get.response);

            let allPings = parseIdsIntoPings(allIds, "\n ").split(" "); //format ids
            let message = "";
            for (let x = 0; x < allPings.length; x++) {
              //loop over all ids
              if (message.length + allPings[x].length <= MAX_MESSAGE_LENGTH) {
                message += allPings[x];
              } else {
                //send message when at full capacity
                await interaction.followUp({
                  content: message,
                  flags: MessageFlags.Ephemeral,
                });
                message = allPings[x]; //set next message to this ping
              }
            }
            //make sure that the last message is sent
            await interaction.followUp({
              content: message,
              flags: MessageFlags.Ephemeral,
            });
          }
        }
      }
      break;

    case bPerso.remove.name:
      toRemove = interaction.options.getUser(bPerso.remove.userOption.name).id;
      res = removeBlacklist(db, toRemove);
      if (res) {
        console.log(
          `${interaction.options.getUser(bPerso.remove.userOption.name).username} a été retiré.e de la blacklist par ${interaction.user.username}`,
        );
        await interactionReply(interaction, bPerso.remove.response_pos);
      } else {
        await interactionReply(interaction, bPerso.remove.response_neg);
      }
      break;
    default:
      await interactionReply(interaction, bPerso.error);
  }
  return;
};

const blacklist = {
  // Allows sentinelles to blacklist users with whom Ewibot will not interact
  name: "blacklist",
  command: command,
  action,
  help: (interaction, userOption) => {
    const personality = PERSONALITY.getPersonality().blacklist;
    const helpToUse = userOption.includes(" ")
      ? personality[userOption.split(" ")[1]]
      : personality;
    interactionReply(interaction, helpToUse.help);
  },
  admin: true,
  releaseDate: null,
  sentinelle: true,
  subcommands: [
    "blacklist",
    "blacklist add",
    "blacklist remove",
    "blacklist get",
  ],
};

export default blacklist;
