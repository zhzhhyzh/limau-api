// Telematic Trip Summary

module.exports = (sequelize, Sequelize) => {
    const tmtrpsum = sequelize.define("tmtrpsum", {
        psmbrpid: {
            type: Sequelize.STRING(255),
            allowNull: false
            // I2Go BP ID
        },
        psmbrdid: {
            type: Sequelize.STRING(255),
            allowNull: false
            // Damoov ID
        },
        pstrpuid: {
            type: Sequelize.STRING(255),
            defaultValue: ""
            // Trip Unique ID
        },
        pstrpsdt: {
            type: Sequelize.DATE,
            defaultValue: new Date()
            // Trip Start Date
        },
        pstrpedt: {
            type: Sequelize.DATE,
            defaultValue: new Date()
            // Trip End Date
        },
        pstrpslt: {
            type: Sequelize.DECIMAL(10, 8),
            // Trip Start Latitude
        },
        pstrpsln: {
            type: Sequelize.DECIMAL(11, 8),
            // Trip Start Longitude
        },
        pstrpflt: {
            type: Sequelize.DECIMAL(10, 8),
            // Trip Finish Latitude
        },
        pstrpfln: {
            type: Sequelize.DECIMAL(11, 8),
            // Trip Finish Longitude
        },
        pstrpdst: {
            type: Sequelize.DECIMAL(11, 5),
            defaultValue: 0
            // Trip Distance (KM)
        },
        pstrpdrm: {
            type: Sequelize.DECIMAL(11, 5),
            defaultValue: 0
            // Trip Duration (Minute)
        },
        pstrpavs: {
            type: Sequelize.DECIMAL(11, 5),
            defaultValue: 0
            // Trip Average Speed
        },
        pstrpmas: {
            type: Sequelize.DECIMAL(11, 5),
            defaultValue: 0
            // Trip Maximum Speed
        },
        pstrpacc: {
            type: Sequelize.INTEGER,
            defaultValue: 0
            // Acceleration Count
        },
        pstrpbrc: {
            type: Sequelize.INTEGER,
            defaultValue: 0
            // Braking Count
        },
        pstrpcrc: {
            type: Sequelize.INTEGER,
            defaultValue: 0
            // Cornering Count
        },
        pstrpsac: {
            type: Sequelize.INTEGER,
            // Safety Score (Acceleration)
        },
        pstrpsbc: {
            type: Sequelize.INTEGER,
            // Safety Score (Braking)
        },
        pstrpscc: {
            type: Sequelize.INTEGER,
            // Safety Score (Cornering)
        },
        pstrpspc: {
            type: Sequelize.INTEGER,
            // Safety Score (Phone Usage)
        },
        pstrpssc: {
            type: Sequelize.INTEGER,
            // Safety Score (Speeding)
        },
        pstrptag: {
            type: Sequelize.STRING(255),
            defaultValue: ""
            // Trip Tag -- Policy UID
        }
    }, { freezeTableName: true },
        {
            indexes: [
                {
                    unique: true,
                    fields: ['psmbrpid', 'psmbrdid', 'pstrpsdt', 'pstrpedt', 'pstrptag']
                }
            ]
        });

    return tmtrpsum;
};