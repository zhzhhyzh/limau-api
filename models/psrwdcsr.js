// Member Cash Out Reports

module.exports = (sequelize, Sequelize) => {
    const psrwdcsr = sequelize.define("psrwdcsr", {
        pscsrnme: {
            type: Sequelize.STRING(255),
            allowNull: false
            // Link to psdocmas
        },
        pscsrsts: {
            type: Sequelize.STRING(10),
            defaultValue: "C"
            // Report Status -- (RPTSTS: C - Completed, E - Failed, P - Pending )
        },
        pscsrstd: {
            type: Sequelize.DATE,
            defaultValue: new Date()
            // Report Status Date
        },
        pscsrerr: {
            type: Sequelize.TEXT
            // Report Generate Failed Reason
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
                    fields: [
                        'pscsrnme'
                    ]
                }
            ]
        });

    return psrwdcsr;
};
