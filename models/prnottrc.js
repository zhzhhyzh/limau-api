// Notification Test Review

module.exports = (sequelize, Sequelize) => {
    const prnottrc = sequelize.define("prnottrc", {
        psusrunm: {
            type: Sequelize.STRING(255),
            allowNull: false
            // Username
        },
        pstrctyp: {
            type: Sequelize.STRING(10),
            allowNull: false
            // Receiver Type ( TRCTYPE: EML - Email, PSH - Push Notification )
        },
        pstrcphm: {
            type: Sequelize.STRING(255),
            defaultValue: ""
            // Receiver Phone Model Name
        },
        psapptkn: {
            type: Sequelize.STRING(50),
            defaultValue: ""
            // Current App/Web Token (Push Notification)
        },
        psrsvsts: {
            type: Sequelize.STRING(1),
            defaultValue: 'Y'
            // Receiver Status ( YESORNO )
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
                    fields: ['psusrunm', 'pstrctyp']
                }
            ]
        });

    return prnottrc;
};