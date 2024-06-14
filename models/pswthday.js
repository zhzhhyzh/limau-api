// Daily Weather

module.exports = (sequelize, Sequelize) => {
    const pswthday = sequelize.define("pswthday", {
        pswthdat: {
            type: Sequelize.DATE,
            defaultValue: new Date()
            // Weather Date
        },
        pswthtyp: {
            type: Sequelize.STRING(5),
            allowNull: false
            // Weather Type(TN- Town, ST - State)
        },
        pswthloc: {
            type: Sequelize.STRING(50),
            allowNull: false
            // Weather Location (Code)
        },
        pswthlod: {
            type: Sequelize.STRING(255),
            allowNull: false
            // Weather Location (Description)
        },
        pswthmon: {
            type: Sequelize.STRING(255),
            allowNull: false
            // Weather - Morning
        },
        pswthaft: {
            type: Sequelize.STRING(255),
            allowNull: false
            // Weather - Afternoon
        },
        pswthngt: {
            type: Sequelize.STRING(255),
            allowNull: false
            // Weather - Night
        },
        pswthtmn: {
            type: Sequelize.STRING(10),
            allowNull: false
            // Temperature - Minimum
        },
        pswthtmx: {
            type: Sequelize.STRING(10),
            allowNull: false
            // Temperature - Maximum
        },
        pslocmap: {
            type: Sequelize.STRING(255),
            allowNull: false
            // Weather Location Mapping from Google (Description)
        },
    },
        { freezeTableName: true },
        {
            indexes: [
                {
                    unique: true,
                    fields: ['pswthtyp','pswthdat']
                }
            ]
        });

    return pswthday;
};