// Data Mart Log

module.exports = (sequelize, Sequelize) => {
    const roudmlog = sequelize.define("roudmlog", {
        dmlogref: {
            type: Sequelize.STRING(50)
            // Log Reference Number
        },
        dmapidom: {
            type: Sequelize.STRING(255),
            // Log API Domain
        },
        dmapinam: {
            type: Sequelize.STRING(255),
            // Log API Path
        },
        dmerrcde: {
            type: Sequelize.STRING(255),
            // Log Error Code
        },
        dmerrdsc: {
            type: Sequelize.TEXT,
            // Log Error Description
        },
        dmloginc: {
            type: Sequelize.TEXT
            // Log Incoming Data
        },
        dmlogout: {
            type: Sequelize.TEXT
            // Log Outgoing Data
        },
        dmcaller: {
            type: Sequelize.STRING(100),
            // API Caller
        },
        dmlogdat: {
            type: Sequelize.DATE,
            defaultValue: new Date()
            // API Call Date
        }
    }, { freezeTableName: true },
        {
            indexes: [
                {
                    unique: true,
                    fields: ['dmlogref', 'logcdate']
                }
            ]
        });

    return roudmlog;
};