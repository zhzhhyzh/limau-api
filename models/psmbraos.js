// Vehicle Off Auto Debit Schedule

module.exports = (sequelize, Sequelize) => {
    const psmbraos = sequelize.define("psmbraos", {
        psaosref: {
            type: Sequelize.STRING(255),
            allowNull: false
            // Off Schedule Reference
        },
        psmbruid: {
            type: Sequelize.STRING(255),
            allowNull: false
            // Member ID
        },
        psvehpov: {
            type: Sequelize.STRING(255),
            defaultValue: ""
            // Previous Active Policy Version ID (i2go)
        },
        psaosfrd: {
            type: Sequelize.DATE,
            defaultValue: new Date()
            // Off Schedule From Date
        },
        psaostrd: {
            type: Sequelize.DATE,
            // Off Schedule To Date
        },
        psaosdat: {
            type: Sequelize.DATE,
            // Off Schedule Request Date
        },
        psaoscdt: {
            type: Sequelize.DATE,
            // Cancel Off Schedule Debit Date
        },
        psaossts: {
            type: Sequelize.STRING(1),
            defaultValue: "Y"
            // Cancel Off Track Schedule (Y - Active, N - Expired)
        }
    }, { freezeTableName: true },
        {
            indexes: [
                {
                    unique: true,
                    fields: ['psaosref', 'psvehpov', 'psaossts']
                }
            ]
        });

    return psmbraos;
};