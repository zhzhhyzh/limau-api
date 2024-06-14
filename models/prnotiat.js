// Notification Attachment

module.exports = (sequelize, Sequelize) => {
    const prnotiat = sequelize.define("prnotiat", {
        prnotcde: {
            type: Sequelize.STRING(10),
            allowNull: false
            // Notification Code
        },
        prnotsnm: {
            type: Sequelize.STRING(255),
            allowNull: false
            // Notification System File Name
        },
        prnotonm: {
            type: Sequelize.STRING(255),
            allowNull: false
            // Notification Original File Name
        },
        prnotast: {
            type: Sequelize.STRING(1),
            defaultValue:'Y'
            // Notification Attachment Status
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
                    fields: ['prnotcde', 'prnotchn']
                }
            ]
        });

    return prnotiat;
};