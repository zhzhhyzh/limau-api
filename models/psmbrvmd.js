// Member - BP (I2Go) (For Record Keeping)

module.exports = (sequelize, Sequelize) => {
    const psmbrvmd = sequelize.define("psmbrvmd", {
        psmbrpid: {
            type: Sequelize.STRING(255),
            allowNull: false
            // Policy System ID - BP ID from i2go
        },
        psmbrunm: {
            type: Sequelize.STRING(255),
            defaultValue: ""
            // Member Username
        },
        psmbrpwd: {
            type: Sequelize.STRING(255),
            defaultValue: ""
            // Member Password
        },
        psmbrphn: {
            type: Sequelize.STRING(255),
            defaultValue: ""
            // Member Phone Number
        },
        psmbrreg: {
            type: Sequelize.STRING(1),
            defaultValue: "N"
            // Member Registered?
        },
        psmbridn: {
            type: Sequelize.STRING(255),
            defaultValue: ""
            // Member Id Number
        },
        psmbrtyp: {
            type: Sequelize.STRING(10),
            defaultValue: "PH"
            // Temporary Member Type (TMBRTYP: PH - Policy Holder, DR - Driver, MB - Member, SD - Sub Driver)
        },
        psmbrctp: {
            type: Sequelize.STRING(25),
            defaultValue: ""
            // Customer Type (CUSTTYPE: IND - Individual, INF - Individual Foreigner, COR - Corporate)
        },
        psmbrdid: {
            type: Sequelize.STRING(255),
            defaultValue: ""
            // Damoov ID
        }
    }, { freezeTableName: true },
        {
            indexes: [
                {
                    unique: true,
                    fields: ['psmbrpid', 'psmbrphn', 'psmbrunm', 'psmbridn']
                }
            ]
        });

    return psmbrvmd;
};