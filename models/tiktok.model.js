const {DataTypes} = require('sequelize');
const sequelize = require('../config/db');

const Videos = sequelize.define(
    'Videos',
    {
        titulo: {
            type: DataTypes.STRING,
        },
        criador: {
            type: DataTypes.STRING,
        },
        descricao: {
            type: DataTypes.STRING,
        },
        visualizacoes: {
            type: DataTypes.INTEGER,
        },
        curtidas: {
            type: DataTypes.INTEGER,
        },
        hashtag: {
            type: DataTypes.STRING,
        },
        urlVideo: {
            type: DataTypes.STRING,
        },
        thumbnail: {
            type: DataTypes.STRING,
        } 
    },
    {
        tableName: 'Videos',
        timestamps:true
    }
);

module.exports = Videos;      