import {
  isApologyUser,
  addApologyCount,
  removeApologyCount,
} from "./db/dbApology.js";

import {
  addBirthday,
  isBirthdayDate,
  removeBirthday,
} from "./db/dbBirthday.js";

import {
  addBlacklist,
  getBlacklist,
  isBlacklistedUser,
  removeBlacklist,
} from "./db/dbBlacklist.js";

import {
  getEventRoles,
  addEventRole,
  updateEventRoleMessageId,
} from "./db/dbEventRoles.js";

import {
  addGiftUser,
  getGiftUsers,
  isGiftUser,
  removeGiftUser,
  isMessageRecipient,
  addGiftMessage,
  removeGiftMessage,
  getGiftMessage,
  addGiftSeparator,
  cleanGiftData,
} from "./db/dbGift.js";

import {
  addIgnoredChannel,
  isIgnoredChannel,
  removeIgnoredChannel,
  addIgnoredUser,
  isIgnoredUser,
  removeIgnoredUser,
} from "./db/dbIgnore.js";

import {
  addPoll,
  getPoll,
  getPolls,
  getPollFromTitle,
  addPollChoices,
  addPollVoter,
  isPollEmptyVotes,
  isThisChoicePollVoter,
  getPollsTitles,
  getPollVoteIndexes,
  getThisChoicePollIndex,
  removePoll,
  removePollChoice,
  removePollIndex,
  resetPollVoters,
  updatePollParam,
  updatePollButtonId,
} from "./db/dbPolls.js";

import {
  addReminder,
  removeReminder,
  updateReminder,
} from "./db/dbReminder.js";

import {
  isStatsUser,
  addStatsData,
  addEmojiData,
  addStatsUser,
  removeStatsUser,
  statsKeys,
  dbReturnType,
  addServerStatsData,
  addServerEmojiCount,
} from "./db/dbStats.js";

import {
  //API
  fetchSpamThread,
  fetchThread,
  //Misc
  clearURL,
  gifRecovery,
  hasApology,
  isAdmin,
  isProduction,
  isReleasedCommand,
  isSentinelle,
  parseEmoji,
  parseUnixTimestamp,
  parseIdsIntoPings,
  removeEmote,
  removePunctuation,
  replaceLineBreak,
  sendBotSpamEmbed,
  setupEmbed,
  //gif
  getHelloGif,
} from "./utils.js";

export {
  // utils
  //API
  fetchSpamThread,
  fetchThread,
  //Misc
  clearURL,
  gifRecovery,
  hasApology,
  isAdmin,
  isProduction,
  isReleasedCommand,
  isSentinelle,
  parseEmoji,
  parseUnixTimestamp,
  parseIdsIntoPings,
  removeEmote,
  removePunctuation,
  replaceLineBreak,
  sendBotSpamEmbed,
  setupEmbed,
  //Gif
  getHelloGif,
  // dbHelper
  //apology
  isApologyUser,
  addApologyCount,
  removeApologyCount,
  //birthday
  addBirthday,
  isBirthdayDate,
  removeBirthday,
  //blacklist
  addBlacklist,
  getBlacklist,
  isBlacklistedUser,
  removeBlacklist,
  //eventRoles
  getEventRoles,
  addEventRole,
  updateEventRoleMessageId,
  //gift
  addGiftUser,
  getGiftUsers,
  isGiftUser,
  removeGiftUser,
  isMessageRecipient,
  addGiftMessage,
  removeGiftMessage,
  getGiftMessage,
  addGiftSeparator,
  cleanGiftData,
  //ignore
  addIgnoredChannel,
  isIgnoredChannel,
  removeIgnoredChannel,
  addIgnoredUser,
  isIgnoredUser,
  removeIgnoredUser,
  //polls
  addPoll,
  getPoll,
  getPolls,
  getPollFromTitle,
  addPollChoices,
  addPollVoter,
  isPollEmptyVotes,
  isThisChoicePollVoter,
  getPollsTitles,
  getPollVoteIndexes,
  getThisChoicePollIndex,
  removePoll,
  removePollChoice,
  removePollIndex,
  resetPollVoters,
  updatePollParam,
  updatePollButtonId,
  //reminder
  addReminder,
  removeReminder,
  updateReminder,
  //stats
  isStatsUser,
  addStatsUser,
  addEmojiData,
  removeStatsUser,
  addStatsData,
  statsKeys,
  dbReturnType,
  addServerStatsData,
  addServerEmojiCount,
};
