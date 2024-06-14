// Vehicle Tagging Schedule

module.exports = (sequelize, Sequelize) => {
    const psvchtag = sequelize.define("psvchtag", {
        psmbruid: {
            type: Sequelize.STRING(25),
            allowNull: false
            // Member ID
        },
        pspolnum: {
            type: Sequelize.STRING(50),
            allowNull: false
            // Policy ID / Vehicle ID
        },
        pstagtyp: {
            type: Sequelize.STRING(10),
            allowNull: false
            // Tagging Type (TAGTYPE: AD - Ad Hoc, SC - Schedule)
        },
        pstagdat: {
            type: Sequelize.DATE,
            allowNull: false
            // Tagging Start Date
        },
        pstagrmk: {
            type: Sequelize.STRING,
            defaultValue: ""
            // Tagging Remarks
        },
        pstagsts: {
            type: Sequelize.STRING(1),
            defaultValue: "Y"
            // Tagging Status (YESORNO)
        },
        pstagssd: {
            type: Sequelize.DATE,
            defaultValue: new Date()
            // Tagging Status Date
        },
        crtuser: {
            type: Sequelize.STRING(255),
            allowNull: false
            // Creation User
        },
        mntuser: {
            type: Sequelize.STRING(255),
            allowNull: false
            // Last Maintained User
        }
    },
        { freezeTableName: true },
        {
            indexes: [
                {
                    unique: true,
                    fields: ['psmbruid', 'pspolnum', 'pstagdat']
                }
            ]
        });

    return psvchtag;
};