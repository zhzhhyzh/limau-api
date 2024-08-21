// Member - Driver Nick Name
module.exports = (sequelize, Sequelize) => {
    const psmbrdnm = sequelize.define("psmbrdnm", {
        psmbruid: {
            type: Sequelize.STRING(255),
            allowNull: false
            // Member ID
        },
        psmdruid: {
            type: Sequelize.STRING(255),
            defaultValue: ""
            // Driver ID -- I2Go BP ID
        },
        psvehnme: {
            type: Sequelize.STRING(255),
            allowNull: false
            // Vehicle Name
        },
        psmbrnme: {
            type: Sequelize.STRING(255),
            defaultValue: ""
            // Member Name
        },
        psmbrnnm: {
            type: Sequelize.STRING(255),
            defaultValue: ""
            // Member Nickname
        },
        psdnmsts: {
            type: Sequelize.STRING(10),
            defaultValue: "Y"
            // Status - YESORNO
        }
    }, { freezeTableName: true },
        {
            indexes: [
                {
                    unique: true,
                    fields: ['psmbruid', 'psvehnme']
                }
            ]
        });

    return psmbrdnm;
};