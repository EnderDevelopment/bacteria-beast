# Bacteria Beast – Minecraft Bedrock Add-on

Bacteria Beast is a horror-themed Minecraft Bedrock Edition add-on that adds a pitch-black bacteria monster to your worlds. This hostile creature is not green: it is a jet-black, 2.4-block-tall bacteria mob with 120 health, fast movement, and a powerful melee attack. Its signature mechanic is noise hunting: whenever a player makes a loud sound nearby — attacking, breaking a block, shooting a projectile, or sending a chat message — the monster hears it, teleports to the player, and kills them instantly. Sneaking, walking, and standing still are safe, so players must move carefully and stay quiet to survive. The monster spawns naturally on the surface in dark areas of overworld biomes, works without experimental features, and is fully summonable and configurable through standard Bedrock entity behavior.

## Install

1. Download the add-on package (`.mcaddon` or the `BacteriaMonster_BP` folder) from GitHub or the EnderDevelopment marketplace.
2. If you received a `.mcaddon` file, simply open it on any device with Minecraft Bedrock Edition — the game imports it automatically. If you received the raw folder, place it in your `development_behavior_packs` folder.
3. Open Minecraft, create or edit a world, and activate the **Bacteria Monster** behavior pack under Add-Ons.
4. No experimental toggles are required. Save and load the world.

## Use

1. Play in Easy, Normal, or Hard difficulty and explore the overworld surface at night or in darkness — the monster spawns naturally in groups of 1–2 where light level is low (0–7).
2. You can also summon one manually with:
   `/summon enderdev:bacteria_monster`
3. Stay quiet: sneaking, walking normally, and standing still will not attract the monster.
4. Avoid loud actions within 16 blocks of it: attacking anything, breaking blocks, shooting bows or crossbows, and chatting will all alert it. When it hears you, it teleports directly to you and kills you instantly, with an explosion particle effect and a broadcast message.
5. If you must fight, remember it has 120 health, deals 8 melee damage, and targets players from up to 24 blocks away — but any hit you land is itself a loud noise.
6. On first spawn in a world, players receive an in-game warning message explaining the noise rules.

### Notes

- The entity uses default rendering; a custom black texture can be added via a resource pack if desired (the behavior pack itself contains no texture file).
- Requires Minecraft Bedrock Edition 1.26.40+ and the `@minecraft/server` 2.9.0 script module (bundled via the pack manifest).

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/8ced2177-f611-45cf-b818-16a374d1fe44?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=8ced2177-f611-45cf-b818-16a374d1fe44
