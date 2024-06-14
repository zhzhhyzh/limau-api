// Push Norification Parameter
module.exports = (sequelize, Sequelize) => {
    const pspshpar = sequelize.define("pspshpar", {
        psactaps: {
            type: Sequelize.STRING(5),
            allowNull: false,
            // Action Type Push Notification Active Period Start
        },
        psactape: {
            type: Sequelize.STRING(5),
            allowNull: false,
            // Action Type Push Notification Active Period End
        },
        psatyaps: {
            type: Sequelize.STRING(5),
            allowNull: false,
            // Activity Type Push Notification Active Period Start
        },
        psatyape: {
            type: Sequelize.STRING(5),
            allowNull: false,
            // Activity Type Push Notification Active Period End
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
        });

    return pspshpar;
};