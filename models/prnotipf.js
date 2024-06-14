// Notification Template Table

module.exports = (sequelize, Sequelize) => {
    const prnotipf = sequelize.define("prnotipf", {
        prnotcde: {
            type: Sequelize.STRING(10),
            allowNull: false
            // Notification Code
        },
        prnotcat: {
            type: Sequelize.STRING(10),
            allowNull: false
            // Notification Category (NOTCAT)
        },
        prnotdsc: {
            type: Sequelize.STRING(255),
            allowNull: false
            // Notification Local Description
        },
        prnotlds: {
            type: Sequelize.STRING(255),
            defaultValue: ""
            // Notification Local Description
        },
        prnotist: {
            type: Sequelize.STRING(1),
            defaultValue: 'Y'
            // Notification Status (YESORNO)
        },
        crtuser: {
            type: Sequelize.STRING(255)
            // Creation User
        },
        mntuser: {
            type: Sequelize.STRING(255)
            // Maintenance User
        }
    }, { freezeTableName: true },
        {
            indexes: [
                {
                    unique: true,
                    fields: ['prnotcde']
                }
            ]
        });

    return prnotipf;
};