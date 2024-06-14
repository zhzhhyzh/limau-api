// Telematic Trip Score  

module.exports = (sequelize, Sequelize) => {
    const tmscrsum = sequelize.define("tmscrsum", {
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
        psscrdat: {
            type: Sequelize.DATE,
            defaultValue: new Date()
            // Summary Date
        },
        psscrsca: {
            type: Sequelize.INTEGER,
            // Score (Acceleration)
        },
        psscrscb: {
            type: Sequelize.INTEGER,
            // Score (Braking)
        },
        psscrscs: {
            type: Sequelize.INTEGER,
            // Score (Speeding)
        },
        psscrscd: {
            type: Sequelize.INTEGER,
            // Score (Distraction)
        },
        psscrsct: {
            type: Sequelize.INTEGER,
            // Score (Turning)
        },
        psscrsco: {
            type: Sequelize.INTEGER,
            // Score (Overall)
        },
        psscrtdt: {
            type: Sequelize.DECIMAL(11, 5),
            defaultValue: 0
            // Distance Travelled
        },
        psscrtdc: {
            type: Sequelize.INTEGER,
            defaultValue: 0
            // Trip Count
        },
        psscrtdr: {
            type: Sequelize.DECIMAL(11, 5),
            defaultValue: 0
            //  Trip Duration (Minute)
        }
    }, { freezeTableName: true },
        {
            indexes: [
                {
                    unique: true,
                    fields: ['psmbrpid', 'psmbruid', 'psscrdat']
                }
            ]
        });

    return tmscrsum;
};