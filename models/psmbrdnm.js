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
        psmbrnme: {
            type: Sequelize.STRING(255),
            defaultValue: ""
            // Member Name
        },
        psmbrnnm: {
            type: Sequelize.STRING(255),
            defaultValue: ""
            // Member Nickname
        }
    }, { freezeTableName: true },
        {
            indexes: [
                {
                    unique: true,
                    fields: ['psmbruid']
                }
            ]
        });

    return psmbrdnm;
};