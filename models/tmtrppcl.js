// Telematic Trip Processing Log

module.exports = (sequelize, Sequelize) => {
    const tmtrppcl = sequelize.define("tmtrppcl", {
        pspcldat: {
            type: Sequelize.DATE,
            defaultValue: new Date()
            // Processing Date
        },
        pspclfnm: {
            type: Sequelize.STRING(255),
            allowNull: false
            // File Name
        },
        pspclrcc: {
            type: Sequelize.INTEGER,
            defaultValue: 0
            // Report Record Count
        }
    }, { freezeTableName: true },
        {
            indexes: [
                {
                    unique: true,
                    fields: ['pspcldat', 'pspclfnm']
                }
            ]
        });

    return tmtrppcl;
};