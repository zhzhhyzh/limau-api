// Weather Code Mapping
module.exports = (sequelize, Sequelize) => {
    const pswthprm = sequelize.define("pswthprm", {
        pswthamt: {
            type: Sequelize.STRING(2),
            allowNull: false,
            // Time (Morning - 24 Hour)
        },
        pswthams: {
            type: Sequelize.STRING(100),
            // Schedule Id (Morning)
        },
        pswthaft: {
            type: Sequelize.STRING(2),
            allowNull: false,
            // Time (Afternoon - 24 Hour)
        },
        pswthafs: {
            type: Sequelize.STRING(100),
            // Schedule Id (Afternoon)
        },
        pswthngt: {
            type: Sequelize.STRING(2),
            // Time (Night - 24 Hour)
        },
        pswthngs: {
            type: Sequelize.STRING(100),
            // Schedule Id (Night)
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

    return pswthprm;
};