// Member's Telematic Heartbeat

module.exports = (sequelize, Sequelize) => {
    const psmbrhbt = sequelize.define("psmbrhbt", {
        psmbruid: {
            type: Sequelize.STRING(25),
            allowNull: false
            // Member ID
        },
        pshbtdat: {
            type: Sequelize.DATE,
            defaultValue: new Date()
            // Heartbeat Received Date
        },
        pshbtbdy: {
            type: Sequelize.JSON,
            // Heartbeat Incoming Data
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

    return psmbrhbt;
};