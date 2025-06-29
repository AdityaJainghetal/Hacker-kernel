const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('HackerKernal', 'root', 'Adityajain@1234', {
    host: 'localhost',
    dialect: 'mysql'
});

module.exports = sequelize;

