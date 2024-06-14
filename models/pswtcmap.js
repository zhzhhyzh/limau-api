// Weather Code Mapping
module.exports = (sequelize, Sequelize) => {
    const pswtcmap = sequelize.define("pswtcmap", {
        pswthcde: {
            type: Sequelize.STRING(10),
            allowNull: false,
            // Weather Code (e.g WT001)
        },
        pswthocd: {
            type: Sequelize.STRING(255),
            allowNull: false,
            // Original Weather Code (e.g Berjerebu)
        },
        psdescen: {
            type: Sequelize.STRING(255),
            allowNull: false,
            // Description (EN)
        },
        psdesccn: {
            type: Sequelize.STRING(255),
            // Description (CN)
        },
        psdescmy: {
            type: Sequelize.STRING(255),
            // Description (MY)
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
                    fields: ['pswthcde']
                }
            ]
        });

    return pswtcmap;
};