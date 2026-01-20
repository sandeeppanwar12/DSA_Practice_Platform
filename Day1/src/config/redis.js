const { createClient } = require('redis');
const redisClient = createClient({
    username: 'default',
    password: process.env.REDIS_PASSWORD,
    socket: {
        host: 'redis-14851.crce263.ap-south-1-1.ec2.cloud.redislabs.com',
        port: 14851
    }
});

module.exports = redisClient;