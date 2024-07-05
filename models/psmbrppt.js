// Member Policy Payment

module.exports = (sequelize, Sequelize) => {
    const psmbrppt = sequelize.define("psmbrppt", {
        psmbruid: {
            type: Sequelize.STRING(25),
            allowNull: false
            // Member ID
        },
        pspptodr: {
            type: Sequelize.STRING(255),
            allowNull: false
            // Order ID
        },
        pspptpol: {
            type: Sequelize.STRING(255),
            defaultValue: ""
            // Policy ID
        },
        pspptamt: {
            type: Sequelize.DECIMAL(15, 2),
            allowNull: false
            // Payment Amount
        },
        pspptdat: {
            type: Sequelize.DATE,
            defaultValue: new Date()
            // Payment Date
        },
        pspptsts: {
            type: Sequelize.STRING(1),
            defaultValue: "C"
            // Payment Status (C - Completed, F - Failed)
        },
        psppttyp: {
            type: Sequelize.STRING(100),
            defaultValue: ""
            // Payment Type (F - Full Payment, R - Recurring Payment)
        },
        pspptpss: {
            type: Sequelize.STRING(1),
            defaultValue: "N"
            // Payment Processed ? (Y - Yes, N - No)
        }
    },
        { freezeTableName: true },
        {
            indexes: [
                {
                    unique: true,
                    fields: ['psmbruid', 'pspptpss', 'pspptdat']
                }
            ]
        });

    return psmbrppt;
};