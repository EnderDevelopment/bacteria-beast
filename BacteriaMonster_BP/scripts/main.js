import { world, system } from "@minecraft/server";

// The Bacteria Monster reacts to loud player actions.
// Loud actions: attacking, breaking a block, shooting a projectile, sprinting into place, using items like a horn, chatting.
// Quiet actions (sneaking, standing still) keep you safe.

const KILL_RANGE = 16; // How close a monster must be to hear you (blocks)

function nearestMonster(loc, dim) {
  let best = null;
  let bestDist = KILL_RANGE + 1;
  for (const ent of dim.getEntities({ type: "enderdev:bacteria_monster" })) {
    const d = ent.location ? distance(ent.location, loc) : Infinity;
    if (d < bestDist) {
      bestDist = d;
      best = ent;
    }
  }
  return best ? { entity: best, dist: bestDist } : null;
}

function distance(a, b) {
  const dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z;
  return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

function makeNoise(player) {
  const result = nearestMonster(player.location, player.dimension);
  if (!result) return;
  const monster = result.entity;
  // The monster heard you: it turns on you and kills you instantly.
  monster.teleport(
    { x: player.location.x, y: player.location.y, z: player.location.z },
    { dimension: player.dimension }
  );
  player.kill();
  player.dimension.spawnParticle?.("minecraft:huge_explosion_emitter", player.location);
  world.sendMessage(`${player.name} made too much noise near the Bacteria Monster...`);
}

// Player attacks something -> loud
world.afterEvents.entityHurt.subscribe((ev) => {
  const source = ev.damageSource?.damagingEntity;
  if (source && source.typeId === "minecraft:player") {
    system.run(() => makeNoise(source));
  }
});

// Player breaks a block -> loud
world.afterEvents.playerBreakBlock.subscribe((ev) => {
  system.run(() => makeNoise(ev.player));
});

// Player shoots a projectile -> loud
world.afterEvents.projectileShootProjectile?.subscribe?.((ev) => {
  const shooter = ev.source;
  if (shooter && shooter.typeId === "minecraft:player") {
    system.run(() => makeNoise(shooter));
  }
});

// Player chats -> loud
world.afterEvents.chatSend.subscribe((ev) => {
  system.run(() => makeNoise(ev.sender));
});

// Sneaking players make no noise: sneak silently past the monster.
world.afterEvents.playerSpawn.subscribe((ev) => {
  if (ev.initialSpawn) {
    ev.player.sendMessage("Beware: the Bacteria Monster hears every loud sound. Sneak to stay silent.");
  }
});
