## 7.5.0
- Upgrade: bump `ewilib` with last version, using ewilib `commons` ([#511](https://github.com/Eccleria/ewibot/pull/511))

### 7.4.1
- Chore: remove `dotenv` ads in console ([#502](https://github.com/Eccleria/ewibot/pull/502))
- Fix: missing mod `perms` on `/blacklist` commands ([#499](https://github.com/Eccleria/ewibot/issues/499)) ([#501](https://github.com/Eccleria/ewibot/pull/501))
- Update: add an auto cleanup after gift session is done ([#421](https://github.com/Eccleria/ewibot/issues/421)) ([#488](https://github.com/Eccleria/ewibot/pull/488))

## 7.4.0
- CI: bump ci node version to latest (24.14.1) ([#471](https://github.com/Eccleria/ewibot/pull/471))
- Chore: 
  - bump `flatted` because of vulnerability ([#456](https://github.com/Eccleria/ewibot/pull/456)) ([s17](https://github.com/Eccleria/ewibot/security/dependabot/17))
  - bump `loadash` because of vulnerability ([#469](https://github.com/Eccleria/ewibot/pull/469)) ([s24](https://github.com/Eccleria/ewibot/security/dependabot/24))
- Chore: move `jest` package to dev dependencies ([#471](https://github.com/Eccleria/ewibot/pull/471))
- Chore: prettier ([482](https://github.com/Eccleria/ewibot/issues/482)) ([#484](https://github.com/Eccleria/ewibot/pull/484))
- Dependabot: use custom labels on MR and prevent canvas patch MR ([#470](https://github.com/Eccleria/ewibot/issues/470)) ([#472](https://github.com/Eccleria/ewibot/pull/472)) ([#474](https://github.com/Eccleria/ewibot/pull/474))
- Feat: Ewibot can now answer questions when asked, with a random sentence from a predefined list ([#404](https://github.com/Eccleria/ewibot/issues/404)) ([#465](https://github.com/Eccleria/ewibot/pull/465))
- Feat: Ewibot now handle `uncaughtException`, `unhandledRejection` and `ShardError` more gracefully ([#417](https://github.com/Eccleria/ewibot/pull/417))
- Feat: admins can now blacklist users so that Ewibot ignores them ([#464](https://github.com/Eccleria/ewibot/issues/464)) ([#479](https://github.com/Eccleria/ewibot/pull/479))
- Update: set `/gift` dates to 2026-7 ([#483](https://github.com/Eccleria/ewibot/pull/483))
- Upgrade: bump `eslint` ([#459](https://github.com/Eccleria/ewibot/pull/459))
- Upgrade: bump `jest` ([#449](https://github.com/Eccleria/ewibot/pull/449))
- Upgrade: bump `tidy-url` ([#478](https://github.com/Eccleria/ewibot/issues/478)) ([#486](https://github.com/Eccleria/ewibot/pull/486))
- Update: set `/gift` dates to 2026-7 ([#483](https://github.com/Eccleria/ewibot/pull/483))
- Upgrade: 
  - bump `eslint` ([#459](https://github.com/Eccleria/ewibot/pull/459))
  - bump `jest` ([#449](https://github.com/Eccleria/ewibot/pull/449))
  - bump `tidy-url` ([#478](https://github.com/Eccleria/ewibot/issues/478)) ([#486](https://github.com/Eccleria/ewibot/pull/486))

## 7.3.0
- CI: bump node version to `20.19.4` ([#447](https://github.com/Eccleria/ewibot/pull/447))
- Fix: `concrete` personality isn't hardcoded anymore ([#452](https://github.com/Eccleria/ewibot/issues/452)) ([#454](https://github.com/Eccleria/ewibot/pull/454))
- Update: `polls` end embed now uses different colors to highlight wining choice ([#392](https://github.com/Eccleria/ewibot/issues/392)) ([#394](https://github.com/Eccleria/ewibot/pull/394))
- Update: `messageReply` now use message id instead of `url` ([#437](https://github.com/Eccleria/ewibot/issues/437)) ([#446](https://github.com/Eccleria/ewibot/pull/446))
- Update: `isABCD` now ignore sanitized words when they are empty ([#448](https://github.com/Eccleria/ewibot/issues/448)) ([#455](https://github.com/Eccleria/ewibot/pull/455))
- Upgrade: bump dependencies `dayjs`, `discordjs`, `nodemon`, `tidy-url` ([#450](https://github.com/Eccleria/ewibot/pull/450)) ([#433](https://github.com/Eccleria/ewibot/pull/433)) ([#439](https://github.com/Eccleria/ewibot/pull/439)) ([#438](https://github.com/Eccleria/ewibot/pull/438)) 

### 7.2.1
- Fix: order not matching betweens `buttons` and `all-roles` description in `embed` ([#445](https://github.com/Eccleria/ewibot/pull/445))

## 7.2.0
- Feat: add `dependabot` ([#431](https://github.com/Eccleria/ewibot/pull/431)) ([#435](https://github.com/Eccleria/ewibot/pull/435))
- Feat: add `tidy-url` dependancy and a "cleanup" of messages having urls with trackers ([#325](https://github.com/Eccleria/ewibot/issues/325)) ([#423](https://github.com/Eccleria/ewibot/issues/423)) ([#351](https://github.com/Eccleria/ewibot/pull/351))
- Feat: add `all-roles` admin command to send the embed related to all roles `roles` ([#441](https://github.com/Eccleria/ewibot/pull/441))

## 7.1.0
- Debug: add `--trace-warnings` fro the `dev` script ([#413](https://github.com/Eccleria/ewibot/issues/413)) ([#414](https://github.com/Eccleria/ewibot/pull/414))
- Debug: replace the majority of `.fetch()` methods using a wrapper, catching errors ([#390](https://github.com/Eccleria/ewibot/pull/390))
- Feat: switch to `ewilib` library ([#425](https://github.com/Eccleria/ewibot/pull/425))
- Fix: apologies only detected 1 out of 2 apologies ([#403](https://github.com/Eccleria/ewibot/issues/403)) ([#405](https://github.com/Eccleria/ewibot/pull/405))
- Fix: `isABCD` wrongly fired on a multi line message ([#380](https://github.com/Eccleria/ewibot/issues/380)) ([#397](https://github.com/Eccleria/ewibot/pull/397))
- Fix: `gift` button giving access to gift message having wrong year in `customId` ([#416](https://github.com/Eccleria/ewibot/pull/416))
- Fix: `role.setColor()` is deprecated, replaced with `role.setColors()` ([#412](https://github.com/Eccleria/ewibot/issues/412)) ([#427](https://github.com/Eccleria/ewibot/pull/427)) ([#430](https://github.com/Eccleria/ewibot/pull/430))
- Fix: wrong command used to `send` in a channel instead of `fetching` a channel ([#419](https://github.com/Eccleria/ewibot/issues/419)) ([#428](https://github.com/Eccleria/ewibot/issues/428)) ([#429](https://github.com/Eccleria/ewibot/pull/429))
- Refacto: ([#415](https://github.com/Eccleria/ewibot/issues/415)) ([#426](https://github.com/Eccleria/ewibot/pull/426))
  - move `classes` files into specific folder 
	- object attributes now have `_` as a prefix
- Remove: unused functions left from Ewibot slicing ([#406](https://github.com/Eccleria/ewibot/pull/406))

# 7.0.0
- Core: slice Ewibot in 2, moderation part now in Sil' Afian ([Ewibot](https://github.com/Eccleria/Sil-Afian))
- Debug: add more logs about `emoteColor`, trying to fix ([#272](https://github.com/Eccleria/ewibot/issues/272)) and ([#376](https://github.com/Eccleria/ewibot/issues/376))
- Fix: rare `polls` crash when vote `collector` fails with an unknow interaction ([#371](https://github.com/Eccleria/ewibot/issues/371)) ([#373](https://github.com/Eccleria/ewibot/pull/373))
- Fix: `polls` now use also maxValue and not totalValues when computing ratio at polls stop ([#375](https://github.com/Eccleria/ewibot/pull/375))
- Fix: app crashed if `user` has guild specific `avatar` ([#378](https://github.com/Eccleria/ewibot/issues/378)) ([#379](https://github.com/Eccleria/ewibot/pull/379))
- Fix: missing the autojoin on `thread` creation ([#379](https://github.com/Eccleria/ewibot/pull/379))
- Fix: removed deprecated client.on("ready"), now use Events enum ([#401](https://github.com/Eccleria/ewibot/issues/401)) ([#402](https://github.com/Eccleria/ewibot/pull/402))
- New: add a `weight` system to the bot activities, enabling better tuning of probabilities ([#382](https://github.com/Eccleria/ewibot/pull/382))
- New: `gift send` now use a modal for `content` formating + `gift get` & `gift remove` reworked ([#396](https://github.com/Eccleria/ewibot/pull/396))
- Update: reduce the `frequency` of auto reactions + add randomness to reactions at content emotes ([#383](https://github.com/Eccleria/ewibot/pull/383))
- Update: `polls` now store `collector` and `timeout` in a `Polls` class instance, fixing ([#326](https://github.com/Eccleria/ewibot/issues/326)). ([#359](https://github.com/Eccleria/ewibot/pull/359))
- Update: `Lucifer`'s age detection is now at 19yo ([#388](https://github.com/Eccleria/ewibot/pull/388))
- Update: `hello` now react with bird emote if text is "coucou" ([#387](https://github.com/Eccleria/ewibot/issues/387)) ([#389](https://github.com/Eccleria/ewibot/pull/389))
- Remove: all doc ([#395](https://github.com/Eccleria/ewibot/issues/395)) ([#398](https://github.com/Eccleria/ewibot/pull/398))

### 6.5.1
- Fix a crash occuring when an pending `alavirien` has left the server when checking if matching criterias ([#353](https://github.com/Eccleria/ewibot/issues/353)) ([#357](https://github.com/Eccleria/ewibot/pull/357))
- Fix: "[object Object]" written in some logs ([#364](https://github.com/Eccleria/ewibot/issues/364)) ([#365](https://github.com/Eccleria/ewibot/pull/365))
- Fix: wrong color saved for marchombre backup after shuffle ([#358](https://github.com/Eccleria/ewibot/issues/358)) [#361](https://github.com/Eccleria/ewibot/pull/361)
- Update: `leadApo` now have 2025 text [#384](https://github.com/Eccleria/ewibot/pull/384)
- Update: channel update `adminLogs` now correclty print the changes when tag are modified for a Forum channel [#366](https://github.com/Eccleria/ewibot/pull/366)

## 6.5.0
- Upgrade: massive changes to dependancies. **BREAKING CHANGES**: it requires Node > v20.11.1. ([#352](https://github.com/Eccleria/ewibot/pull/352))
- Update: apologies are now found using a loop. ([#354](https://github.com/Eccleria/ewibot/pull/354))
- Fix: crash when the Channels positions are swapped but then cancelled. ([#355](https://github.com/Eccleria/ewibot/issues/355)) ([#356](https://github.com/Eccleria/ewibot/pull/356))

## 6.4.0
- Upgrade: `discordjs` to version 14.16.3. **BREAKING CHANGES**: it requires Node > v18. ([#334](https://github.com/Eccleria/ewibot/pull/334))
- Fix: now check the length of `polls` choices (<= 256) ([#331](https://github.com/Eccleria/ewibot/issues/331)) ([#344](https://github.com/Eccleria/ewibot/pull/344))
- Update: `polls` now use the max of votes to compute vote ratio for progress bar ([#239](https://github.com/Eccleria/ewibot/issues/239)) ([#335](https://github.com/Eccleria/ewibot/pull/335))
- Update: now use `Colors` type from `discord.js` instead of strings ([#338](https://github.com/Eccleria/ewibot/issues/338)) ([#349](https://github.com/Eccleria/ewibot/pull/349))
- Update: now use `AuditLogEvent` type from `discord.js` instead of strings ([#348](https://github.com/Eccleria/ewibot/issues/348)) ([#350](https://github.com/Eccleria/ewibot/pull/350))
- Update: `guildBanAdd` `embed` now display banned user's Id ([#346](https://github.com/Eccleria/ewibot/issues/346)) ([#347](https://github.com/Eccleria/ewibot/pull/347))

### 6.3.2
- Fix: rare case of `embed` being undefined during `processGeneralEmbed` ([#336](https://github.com/Eccleria/ewibot/issues/336)) ([#339](https://github.com/Eccleria/ewibot/pull/339))
- Update: `/gift` ([#337](https://github.com/Eccleria/ewibot/pull/337)) ([#340](https://github.com/Eccleria/ewibot/pull/340))
	- set dates to 2025
	- message reception is now a real `Interval`

### 6.3.1
- Fix: rare crash on unknown interaction reply ([#329](https://github.com/Eccleria/ewibot/issues/329)) ([#330](https://github.com/Eccleria/ewibot/pull/330))
- Fix: crash on `/concrete` if user does not have a custom pp ([#332](https://github.com/Eccleria/ewibot/issues/332)) ([#333](https://github.com/Eccleria/ewibot/pull/333))
- Update: `/polls` now uses "&" to separate emotes ([#328](https://github.com/Eccleria/ewibot/pull/328))

## 6.3.0
- Debug: remove a useless log for alavirien attribution check ([#314](https://github.com/Eccleria/ewibot/pull/314))
- Feat: Send `poll` results in ending message ([#239](https://github.com/Eccleria/ewibot/issues/239)) ([#311](https://github.com/Eccleria/ewibot/pull/311))
- Feat: Send a reminder 1h before `poll` end ([#239](https://github.com/Eccleria/ewibot/issues/239)) ([#313](https://github.com/Eccleria/ewibot/pull/313))
- Fix: wrong pin `executor` on `log` ([#307](https://github.com/Eccleria/ewibot/issues/307)) ([#320](https://github.com/Eccleria/ewibot/pull/320))
- Fix: crash on `content` being too long when creating `octagonalLog` ([#323](https://github.com/Eccleria/ewibot/issues/323)) ([#324](https://github.com/Eccleria/ewibot/pull/324))
- Update: `poll` 2nd embed now display both timeout and ending date ([#312](https://github.com/Eccleria/ewibot/pull/312))
- Update: `apology` `regex` now handle the word "dézo" and its affiliates ([#315](https://github.com/Eccleria/ewibot/pull/315)) ([#317](https://github.com/Eccleria/ewibot/pull/317))
- Update: `save-logs` now check next message if it's an attachment ([#303](https://github.com/Eccleria/ewibot/issues/303)) ([#309](https://github.com/Eccleria/ewibot/pull/309))
- Update: `LuciferAge` set at 18yo ([#327](https://github.com/Eccleria/ewibot/pull/327))

### 6.2.1
- Fix: `poll` now handle the case of a deleted pollMessage both at startup and running ([#308](https://github.com/Eccleria/ewibot/pull/308))

## 6.2.0
- Fix: `ChannelPinnedMessage` error during message delete ([#301](https://github.com/Eccleria/ewibot/issues/301)) ([#302](https://github.com/Eccleria/ewibot/pull/302))
- Feat: add `unix` `timestamp` usage in AdminLogs ([#275](https://github.com/Eccleria/ewibot/issues/275)) ([#304](https://github.com/Eccleria/ewibot/pull/304)) ([#258](https://github.com/Eccleria/ewibot/issues/258)) ([#286](https://github.com/Eccleria/ewibot/pull/286))
- Update: `/vest` now send picture in `interaction` reply ([#294](https://github.com/Eccleria/ewibot/issues/294)) ([#295](https://github.com/Eccleria/ewibot/pull/295))

## 6.1.0
- Fix: `activity` not using `ActivityType` ([#278](https://github.com/Eccleria/ewibot/issues/278)) ([#279](https://github.com/Eccleria/ewibot/pull/279))
- Fix: `/vest` ([#280](https://github.com/Eccleria/ewibot/pull/280))
	- missing credits in `/help`
	- wrong behaviour on vest send
- Fix: `/polls nouveau-choix` removing timeout embed ([#282](https://github.com/Eccleria/ewibot/pull/282))
- Fix: `/personality` missing MODERATE_MEMBERS permission snowflake ([#283](https://github.com/Eccleria/ewibot/pull/283))
- Fix: `gift` wrong color string ([#287](https://github.com/Eccleria/ewibot/pull/287))
- Fix: missing `vest` personality in `funny` json ([#290](https://github.com/Eccleria/ewibot/pull/290))
- Feat: add Sentinelles `/timeout` command for better timeout duration customization ([#281](https://github.com/Eccleria/ewibot/pull/281))
- HotFix: wrong color used for `octagonal log` ([#297](https://github.com/Eccleria/ewibot/issues/297)) ([#298](https://github.com/Eccleria/ewibot/pull/298))
- Update: reduce `activity` timeout max duration ([#279](https://github.com/Eccleria/ewibot/pull/279))
- Update: `/reaction` now uses lowerCased emote names ([#284](https://github.com/Eccleria/ewibot/issues/284)) ([#285](https://github.com/Eccleria/ewibot/pull/285))
- Update: `apologies` featuring "excuses" ([#288](https://github.com/Eccleria/ewibot/pull/288))
- Update: `polls` max duration ([#299](https://github.com/Eccleria/ewibot/pull/299))

# 6.0.0
- Core: reorganize functions and methods for consistency ([#247](https://github.com/Eccleria/ewibot/pull/247))
	- admin/commands utils that are shared in another folder were moved in helpers utils file
	- `Commons` class and some functions (`setupEmbed`, `finishEmbed`) were simplified
	- `listeners` are now more consistent (`onInteractionCreate`, `onMessageCreate` moved)
	- a lot of function names were modified for easier understanding
	- `concrete` folder were move in pics, for future pictures fonctionalities
	- simplify `bot` main file
	- add jest for future unit testing and auto tests
	- public `text` are now in personality
- Doc:
	- update `readme` with recent and older changes ([#247](https://github.com/Eccleria/ewibot/pull/247)) ([#245](https://github.com/Eccleria/ewibot/pull/245))
	- add more docstrings to functions/methods ([#247](https://github.com/Eccleria/ewibot/pull/247))
	- add `canvas` (`concrete` + `vest`) + `helpers` + `announce` doc ([#259](https://github.com/Eccleria/ewibot/pull/259)) ([#245](https://github.com/Eccleria/ewibot/pull/245))
- Fix: wrong behaviour if only one time value is set for `poll` timeout ([#276](https://github.com/Eccleria/ewibot/issues/276))
- Feat: add admin `/reaction` command to make the bot react to designated message ([#251](https://github.com/Eccleria/ewibot/pull/251))
- Feat: add `vest` command, creating a personnalized `vest` with `user` data ([#259](https://github.com/Eccleria/ewibot/pull/259))
- Feat: add admin `/personality` command ([#270](https://github.com/Eccleria/ewibot/pull/270))
- Feat: add `poll` ending time in a new embed ([#277](https://github.com/Eccleria/ewibot/issues/277))
- Update: `concrete` and `vest` store pp hash in pic name for easier pic update ([#260](https://github.com/Eccleria/ewibot/pull/260))

### 5.5.3
- Fix: wrong uptade value for PR ([#269](https://github.com/Eccleria/ewibot/pull/269)) ([#271](https://github.com/Eccleria/ewibot/pull/271)). ([#274](https://github.com/Eccleria/ewibot/pull/274))
- Update: remove `messageUpdate` length filter which remove some important logs ([#269](https://github.com/Eccleria/ewibot/pull/269))
- Update: `gift` ([#268](https://github.com/Eccleria/ewibot/issues/268)) ([#271](https://github.com/Eccleria/ewibot/pull/271))
	- disable older buttons using a yearly `customId` recognition.
	- update dates to 2023 case
	- `/gift accepting` now display full tag list if no `recipient` argument

### 5.5.2
- Feat: optional `activity` for Halloween ([#262](https://github.com/Eccleria/ewibot/issues/262)) ([#263](https://github.com/Eccleria/ewibot/pull/263)) ([#264](https://github.com/Eccleria/ewibot/pull/264))

### 5.5.1
- Fix: wrong `author` on some `onThreadCreate` log when `thread` is created ([#252](https://github.com/Eccleria/ewibot/issues/252)) ([#253](https://github.com/Eccleria/ewibot/pull/253))
- Fix: multiple `poll` issues ([#240](https://github.com/Eccleria/ewibot/issues/240)) ([#254](https://github.com/Eccleria/ewibot/pull/254))
	- error if user vote during `poll` closure
	- difficulties on `emote` detection in `poll` choice submission
	- `dbPoll` `undefined` if accessed after `poll` closure
- Update: `/roll` result is now public ([#261](https://github.com/Eccleria/ewibot/pull/261))

## 5.5.0
- Feat: statistics ([#234](https://github.com/Eccleria/ewibot/pull/234))
	- add `/stats use` command to dis/enable Ewibot stats for requesting user
	- count `gifs`, `hello` words, `hungry` words, and `emojis` for accepting users
	- count `emotes` occurences and `cats` pictures sent for whole guild
- Feat: `dbReturnType` frozen object with returned values for db helpers ([#234](https://github.com/Eccleria/ewibot/pull/234))
- Fix: alavirien wrong db access when alavirien check ([#250](https://github.com/Eccleria/ewibot/pull/234))

## 5.4.0
- Feat: add reaction if is mentioned by a user ([#230](https://github.com/Eccleria/ewibot/pull/230))
- Feat: add `DEBUGLOGS` .env attribute - this add console.logs when switched to "yes"
- Fix: wrong `apology` detection 
	- missing " " count during word detection ([#233](https://github.com/Eccleria/ewibot/pull/233))
	- issue with last word detection - now use `reduce` for easier implementation ([#235](https://github.com/Eccleria/ewibot/pull/235))
- Fix: `help` for `polls` was inaccessible for users ([#220](https://github.com/Eccleria/ewibot/pull/220))
- Update: `adminLogs` `attachments` ([#231](https://github.com/Eccleria/ewibot/pull/231))
	- attachments are now sent as replies to main log message
	- `save-log` now is able to save attachment messages
- Update: `adminLogs` `memberKick` embed now has user id ([#232](https://github.com/Eccleria/ewibot/pull/232))
- Update: `polls` ([#220](https://github.com/Eccleria/ewibot/pull/220))
	- add `anonymous` option for `update` button
	- add `/poll stop` command - usefull if buttons are not sent by Discord
	- add `author` optional option for `/poll create`
	- `refresh` poll is now fired along with `stop`
	- `reply` to poll to announce poll stop
	- add `heures`, `minutes` optional options for poll lifespan

## 5.3.0
- Fix: `eventRoles` attribution that unexpectedly worked for a new user
	- no satisfying explanation found ([#198](https://github.com/Eccleria/ewibot/pull/198))
	- wrong order in #198 fix ([#222](https://github.com/Eccleria/ewibot/pull/222))
- Fix: `apologies` multiple issues ([#225](https://github.com/Eccleria/ewibot/pull/225))
	- wrong word detection brecause of word prefix sliced in some cases
	- `\n` 5.2.0 fix was creating unexpected words - is now replaced by " "
	- missing stopping condition for while loop ([#229](https://github.com/Eccleria/ewibot/pull/229))
- New: add `/lead-apo` admin only command to send apologies leaderboard ([#223](https://github.com/Eccleria/ewibot/pull/223))
- Update: `alavirien` check using a `toUpdate` list ([#211](https://github.com/Eccleria/ewibot/pull/211))
	- minimize checkAlavirien process
	- **WARNING** breaking changes to `db`, please update the file
- Update: `adminLogs` for leaving members now sent in new log channel ([#227](https://github.com/Eccleria/ewibot/pull/227))

## 5.2.0
- Fix: `channelUpdate` log with incomplete text when position update is canceled by user ([#209](https://github.com/Eccleria/ewibot/pull/209))
- Fix: `apology` not detected because of `\n` character next to an apology ([#210](https://github.com/Eccleria/ewibot/pull/210))
- Fix: `channelUpdate` log
	- wrong log text with some channels order because of wrong variable usage ([#212](https://github.com/Eccleria/ewibot/pull/212))
	- wrong duplicates check because of indentation "  " and "\n" ([#212](https://github.com/Eccleria/ewibot/pull/212))
	- remove embed sending if no ChannelUpdate AuditLog ([#214](https://github.com/Eccleria/ewibot/pull/214))
- Fix: adminLogs `banAdd` && `banRemove` : missing an argument, breaking `setupEmbed` ([#216](https://github.com/Eccleria/ewibot/pull/216))

## 5.1.0
- Debug: remove `console.log` for polls monitoring ([#202](https://github.com/Eccleria/ewibot/pull/202))
- Fix: typo on `anonymous` check during poll refresh ([#199](https://github.com/Eccleria/ewibot/pull/199))
- Fix: missing role permission by upgrading `discord.js` to 13.16.0 ([#207](https://github.com/Eccleria/ewibot/pull/207))
- New: refacto on `activities` ([#204](https://github.com/Eccleria/ewibot/pull/204))
- New: add `reminder` storage in db to mitigate `reminder` lose on bot restart ([#206](https://github.com/Eccleria/ewibot/pull/206))
- Remove: `twitter` unused code ([#205](https://github.com/Eccleria/ewibot/pull/205))
- Remove: useless client attributes ([#205](https://github.com/Eccleria/ewibot/pull/205))

### 5.0.1
- Fix: `botMessage` missing `setDefaultMemberPermission` ([#184](https://github.com/Eccleria/ewibot/pull/184))
- Fix: wrong commons usage from `eventRoles` buttons ([#190](https://github.com/Eccleria/ewibot/pull/190))
- Fix: wrong arg order when using `removeAlavirien` ([#191](https://github.com/Eccleria/ewibot/pull/191))
- Fix: missing alavirien personality since 5.0.0 ([#193](https://github.com/Eccleria/ewibot/pull/193))
- Fix: rare `Unknown interaction` with poll settings buttons ([#195](https://github.com/Eccleria/ewibot/pull/195))

# 5.0.0
- New: `commons.js` file - `Class Commons` with same behaviour as `Class Personality` ([#138](https://github.com/Eccleria/ewibot/pull/138), [#181](https://github.com/Eccleria/ewibot/pull/181))
- New: admin `/commands` `message send/reply` for dev usage ([#139](https://github.com/Eccleria/ewibot/pull/139))
- Remove: `$commands` (birthday, concrete, help, ignoreUser, ignoreChannel, ping, reminder, roll) ([#134](https://github.com/Eccleria/ewibot/pull/134), [#137](https://github.com/Eccleria/ewibot/pull/137))
- Remove: $ access to remaining `$commands` (leadApo, pronouns, spotify) ([#134](https://github.com/Eccleria/ewibot/pull/134), [#137](https://github.com/Eccleria/ewibot/pull/137))
- Remove: `$commands` helpers (checkIsOnThread, isCommand) ([#134](https://github.com/Eccleria/ewibot/pull/134), [#137](https://github.com/Eccleria/ewibot/pull/137))
- Remove: `onPrivateMessage` - dev ability to speak through Ewibot ([#139](https://github.com/Eccleria/ewibot/pull/139))
- Update: files now use `COMMONS` object instead of commons.json parse ([#138](https://github.com/Eccleria/ewibot/pull/138), [#181](https://github.com/Eccleria/ewibot/pull/181))
- Update: personality organisation ([#140](https://github.com/Eccleria/ewibot/pull/140))
	- explode personalities.json file into 3 files
	- regroup files into personalities folder
- Update dbHelper organisation ([#153](https://github.com/Eccleria/ewibot/pull/153))
	- explode dbHelper.js into files
	- regroup new files in new db folder
	- every dbHelper function have `db` as first arg
- Update AdminLogs: ([#159](https://github.com/Eccleria/ewibot/pull/159))
	- messageUpdate now with un/pinned author and message channel

### 4.9.4
- Fix: filter ChannelLog channels without position change and not in bulk ([#180](https://github.com/Eccleria/ewibot/pull/180))
- Fix: RoleLog filter roles with no position change ([#179](https://github.com/Eccleria/ewibot/pull/179))

### 4.9.3
- Fix: missing frequency check for reducing April Fools react occurence

### 4.9.2
- Upgrade: discord.js to 13.14, fixing ([#173](https://github.com/Eccleria/ewibot/issues/173))

### 4.9.1
- Feat: new emote reaction on `reactionHandler`
- Fix: rare case when `AuditLog.executor` is not retrieved
- Fix: pronouns rare case with missing json. Add log for monitoring.
- Update: `checkProdTestMode` now `isTestServer` for clarity

## 4.9.0
- Update: pronouns buttons with `pronouns_` prefix
- Feat: `/event-roles create` subcommand for event role creation
- Feat: `/event-roles send` subcommand for event roles attribution
- Fix: `$pronouns` with missing `currentServer` arg

### 4.8.3
- Feat: guildMemberAdd now filter debug mode & test/prod
- Update: channel permission overwrite logs now adapt text to added/removed permissions 

### 4.8.2
- Disable: Twitter API no longer free, disabling Twitter link
- Fix: alavirien checking wrong sentinelle member + not fetching old presentations
- Fix: dbHelper `removeAlavirien` wrong param order in `checkDb`
- Fix: handle empty twitter fetched data when is only retweets

### 4.8.1
- Fix: activities updated with setInterval, wrongly used as setTimeout
- Fix: giving alavirien role to sentinelle reacting and not to presenting user

## 4.8.0
- Feat: attribution of alavirien role for users' presentation with Sentinelle reaction
- Feat: check new user alavirien eligibility each night
- Feat: remove logs from user arrival/departure
- Fix: reverse-translator error on message with empty content
- Update: `reverse-translator` now can translate frequent-logs
- Update: add gift button date check + change gift command release date 

## 4.7.0
- Feat: New Year personality
- Feat: dbHelper addGiftSeparator()
- Fix: `getLogChannel` deprecated use in generalEmbed(), octagonalLog(), savelog action()
- Fix: messageDelete log now handle system `CHANNEL_PINNED_MESSAGE` message deletion
- Fix: missing tweet removing from db when sending tweets from timeout listener
- Fix: role logs fired before the end of `shuffle` loop
- Update: timeout with db modification once 12/27
- Update: bot message once New Year

## 4.6.0
- Feat: bot birthday emote
- Feat: `/shuffle` command:
	- `startstop` that allows to start and stop the role color shuffle loop
	- `set` subcommand to modify shuffle loop waitingTime 
- Update: `roleUpdate` log ignore role logs when loop is active

## 4.5.0
- Feat: december month emote
- Feat: Ewibot `Activities`
- Feat: new commands:
	- `/reverse` allows to return a reversed string, with options
	- `reverse-translator` context command for translating `/reversed` text
- Update: Add /commands access for existing commands: 
	`ping` `help` `roll` `ignoreChannel` `ignore` `concrete` `birthday` `reminder`
- Update: `ignore` is now `/ignore_user`
- Update: `/help` now with adapatative autocomplete and action according to user rigths
- Update: gift Christmas embed with correct fan-art
- Fix: `/gift remove` cases that caused db error

### 4.4.1
- Hotfix: removing defaultMemberPermission for `/gift` preventing every user from using it

## 4.4.0
- Feat: `/help` command with autocomplete feature
- Feat: `/gift` commands: `use`, `add`, `remove`, `get`, `accepting`
- Feat: `/announce` command
	- announce confirmation button
	- `announce_gift` as first annouce
- Update: share functions from `pronouns.js` (`buttonHandler`, `createButton`)
- Update: add announce personality part where announce_... content is stored

## 4.3.0
- Feat: twitter
	- commands
	- loop for tweets auto fetch
- Fix: `commands.md` with wrong links and typos
- Fix: `messageDelete` deleter not as embed
- Fix: `date` log field now adapt between prod and test mode
- Fix: `memberKick` wrong db index access 
- Fix: rare crash case with `updateChannel` after `memberKick`
- Doc : `twitter.md`

## 4.2.0
- Feat: add imported gif log detection
- Feat: add 1024> content length in `messageDelete`/`Update` logs
- Feat: add logRemover difference between db data and bulkDelete result
- Feat: `save-log` moderation context command
- Feat: messageUpdate 🛑 `log`
- Fix: `finishEmbed` missing catch return case
- Fix: missing `logsRemover` when the day of restarting bot
- Fix: wrong `messageDelete` `AuditLog` date usage
- Fix: test logThreadId
- Fix: wrong `kicklog` fire when user left
- Update: `admin.md` with more recent code

## 4.1.0
- Doc: `admin.md`
- Fix: wrong prod bot triggered by test server changes
- Feat: `frequent logs` remover using db
- Feat: `octagonalSign` detection and log

### 4.0.1
- Update: pronouns with latests moderation choices
- Update: Lucifer regex

# 4.0.0
- Feat: admin logs
- Feat: `pronouns` role attribution
- Feat: add admin property to `Personality` class
- Fix: `apology` regex
- Fix: `commons` access in listeners file
- Update: readme

## 3.6.0
- Fix: `apology` regex
- Feat: Lucifer regex

## 3.5.0
- Feat: add `leadApo` admin command

### 3.4.1
- Fix: `sanitizePunctuation` with `replaceAll` typo

## 3.4.0
- Feat: cosmetic `roles` attribution
- Feat: add pride month emote reaction
- Fix: `apology` regex
- Fix: json file access error from package update
- Fix: `onRemoveReminderReaction` useless client arg
- Update: `readme`

### 3.3.1
- Fix: missing spotify command in index.js
- Fix: spotify errors
- Fix: apology regex

## 3.3.0
- Feat: `--force` concrete arg
- Feat: first `readme`
- Feat: add ewibot reaction when self concrete 
- Fix: major code reorganization 
	- more comments
	- `Personality` class
	- `personalities` typos
	- reorder using alphabet order
	- new `listeners` file
	- new `spotify` files
	- `static` folder

## 2.2.0
- Feat: `concrete` command

### 2.1.2
- Fix: `spotify` personality

### 2.1.1
- Fix: remove `reminder` dm possibility for further fix
- Fix: `roll` wrong check + wrong value returned

## 2.1.0
- Feat: add `roll` command
- Fix: `personality` typos
- Update: adapt `birthday` to new command format 

### 2.0.2
- Fix: `personality` missing args
- Fix: `reminder`/`birthday` wrong personality arg used

### 2.0.1
-Fix: personality normal `help` wrongly exploded on multiple lines

## 2.0.0
- Feat: ewibot `personality`

### 1.4.1
- Feat: add `birthday` date check for too old/young dates

## 1.4.0
- Feat: add `birthday` command
- Fix: add missing `help.help`
- Fix: `reactionHandler` wrong emote check

## 1.3.0
- Feat: add `ignoreChannel` admin command
- Feat: add DM possibility for reminder

## 1.2.0
- Feat: add apology counting in `db`
- Feat: add `db` update delayed by setInterval

### 1.1.1
- Fix: Fix missing change of spotify remove emoji, modified in 1.1.0

## 1.1.0
- Feat: handle private messages from admins for sharing it in desired channel
- Feat: add `reminder` command
- Fix: `isAbcd` behaviour with unicode

### 1.0.1
- Fix: rename `tslicheyeReactId` into `eyeReactId`

# 1.0.0
- First instalment
