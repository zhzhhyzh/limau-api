// Notification Template Message Table

module.exports = (sequelize, Sequelize) => {
    const prnotimg = sequelize.define("prnotimg", {
        prnotcde: {
            type: Sequelize.STRING(10),
            allowNull: false
            // Notification Code
        },
        prnotlng: {
            type: Sequelize.STRING(10),
            allowNull: false
            // Notification Language (LANG)
        },
        prnotttl: {
            type: Sequelize.STRING(250)
            // Notification Title
        },
        prnotmsg: {
            type: Sequelize.TEXT
            // Notification Message
        },
        prnotchn: {
            type: Sequelize.STRING(4)
            // Notification Channel
        },
        prnotist: {
            type: Sequelize.STRING(1),
            defaultValue: 'A'
            // Notification Status (NOTSTAT)
        },
        prnotimg:{
            type: Sequelize.STRING(255),
            // Notification Image
        },
        prnoturl:{
            type: Sequelize.STRING(255),
            // allowNull: false
            // Notification URL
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

    return prnotimg;
};