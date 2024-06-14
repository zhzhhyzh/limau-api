// Customer Master 

module.exports = (sequelize, Sequelize) => {
    const pscifmas = sequelize.define("pscifmas", {
        pscifuid: {
            type: Sequelize.STRING(100),
            allowNull: false
            // Customer Unique ID
        },
        psciftyp: {
            type: Sequelize.STRING(10),
            defaultValue: "P"
            // Customer Type (CIFTYPE: P - Policy Holder, M - Main Driver, C - Corporate)
        },
        pscifnme: {
            type: Sequelize.STRING(255),
            allowNull: false
            // Customer Name
        },
        pscifext: {
            type: Sequelize.STRING(50),
            allowNull: false
            // External Reference - Limau Reference
        },
        pscifidt: {
            type: Sequelize.STRING(10),
            defaultValue: ""
            // ID Type (IDTYPE: NRIC - New IC, PSPT - Passport)
        },
        pscifidn: {
            type: Sequelize.STRING(100),
            defaultValue: ""
            // ID Number
        },
        pscifeml: {
            type: Sequelize.STRING(255),
            allowNull: false
            // Email Address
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
                    fields: ['pscifuid', 'pscifext', 'pscifeml']
                }
            ]
        });

    return pscifmas;
};