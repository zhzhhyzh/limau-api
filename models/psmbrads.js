// Vehicle Off Auto Debit Schedule

module.exports = (sequelize, Sequelize) => {
    const psmbrads = sequelize.define("psmbrads", {
        psadsref: {
            type: Sequelize.STRING(255),
            allowNull: false
            // Auto Debit Schedule Reference
        },
        psvehpol: {
            type: Sequelize.STRING(255),
            defaultValue: ""
            // Policy ID (i2go)
        },
        psadsfrd: {
            type: Sequelize.DATE,
            defaultValue: new Date()
            // Off Auto Debit From Date
        },
        psadstrd: {
            type: Sequelize.DATE,
            // Off Auto Debit To Date
        },
        psadsdat: {
            type: Sequelize.DATE,
            // Off Auto Debit Request Date
        },
        psadscdt: {
            type: Sequelize.DATE,
            // Cancel Off Auto Debit Date
        },
        psadssts: {
            type: Sequelize.STRING(1),
            defaultValue: "Y"
            // Cancel Off Track Schedule (Y - Active, N - Expired)
        }
    }, { freezeTableName: true },
        {
            indexes: [
                {
                    unique: true,
                    fields: ['psadsref', 'psvehpol', 'psadssts']
                }
            ]
        });

    return psmbrads;
};