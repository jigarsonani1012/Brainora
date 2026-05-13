const Redis = require("ioredis");
const { env } = require("../config/env");

let redis;

function getRedisClient() {
  if (!redis) {
    redis = new Redis(env.redisUrl, {
      lazyConnect: true,
      maxRetriesPerRequest: 1,
    });

    redis.on("error", () => {
      // Redis is optional for local development.
    });
  }

  return redis;
}

module.exports = { getRedisClient };
