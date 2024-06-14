// Trip Master 

module.exports = (sequelize, Sequelize) => {
    const tmtrpmas = sequelize.define("tmtrpmas", {
        pstripid: {
            type: Sequelize.STRING(100),
            allowNull: false
            // Trip Unique ID
        },
        psmbruid: {
            type: Sequelize.STRING(100),
            allowNull: false
            // Member Unique ID
        },
        pstrpscr: {
            type: Sequelize.INTEGER,
            allowNull: false
            // Trip Score
        },
        pstrpstd: {
            type: Sequelize.DATE,
            allowNull: false
            // Trip Start Date Time
        },
        pstrpetd: {
            type: Sequelize.DATE,
            allowNull: false
            // Trip End Date Time
        },
    }, { freezeTableName: true },
        {
            indexes: [
                {
                    unique: true,
                    fields: ['pstripid', 'psmbruid']
                }
            ]
        });

    return tmtrpmas;
};