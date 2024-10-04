// Member Cash Out Requests

module.exports = (sequelize, Sequelize) => {
    const psrwdcsh = sequelize.define("psrwdcsh", {
        pscshref: {
            type: Sequelize.STRING(255),
            allowNull: false
            // Cashout Reference Number
        },
        psrwmuid: {
            type: Sequelize.STRING(50),
            allowNull: false,
            // Rewards Member UID -- Link to psrwdmbr
        },
        psrwpoid: {
            type: Sequelize.STRING(100),
            allowNull: false
            // Policy UID -- i2Go -- Link to psrwdpol
        },
        pscshrqd: {
            type: Sequelize.DATE,
            defaultValue: new Date()
            // Request Date
        },
        pscshrqs: {
            type: Sequelize.STRING(10),
            defaultValue: "PEN"
            // Request Status 
        },
        pscshrsd: {
            type: Sequelize.DATE,
            defaultValue: new Date()
            // Request Status Date
        },
        pscshapv: {
            type: Sequelize.STRING(255),
            defaultValue: ""
            // Approver -- psusrprf (admin)
        },
        pscshrmk: {
            type: Sequelize.TEXT,
            // Approver Remarks
        },
        pscshamt: {
            type: Sequelize.DECIMAL(15, 2),
            defaultValue: 0
            // Cashout Amount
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
                        'pscshref',
                        'psrwmuid'
                    ]
                }
            ]
        });

    return psrwdcsh;
};
