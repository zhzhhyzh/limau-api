// Vehicle Off Track Schedule

module.exports = (sequelize, Sequelize) => {
    const psmbrvsc = sequelize.define("psmbrvsc", {
        psmbrvid: {
            type: Sequelize.STRING(255),
            allowNull: false
            // Vehicle System ID (i2go Vehicle ID)
        },
        psvscfrd: {
            type: Sequelize.DATE,
            defaultValue: new Date()
            // Off Track From Date
        },
        psvsctrd: {
            type: Sequelize.DATE,
            // Off Track To Date
        }
    }, { freezeTableName: true },
        {
            indexes: [
                {
                    unique: true,
                    fields: ['psmbruid', 'psmbrvid']
                }
            ]
        });

    return psmbrvsc;
};