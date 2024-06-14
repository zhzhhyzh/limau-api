// Notification Delivery Header File

module.exports = (sequelize, Sequelize) => {
    const prnotdvh = sequelize.define("prnotdvh", {
        prnotprf: {
            type: Sequelize.STRING(50),
            allowNull: false
            // Notification Reference Number
        },
        prnottyp: {
            type: Sequelize.STRING(3),
            allowNull: false
            // Notification Delivery Type - General Code (NOTDTP, ADH - Adhoc, SCH - Scheduled)
        },
        prnottmp: {
            type: Sequelize.STRING(25),
            allowNull: false
            // Notification Template Code
        },
        prnotchn: {
            type: Sequelize.STRING(5)
            // Notification Channel - General Code (NOTCHNL)
        },
        prnotist: {
            type: Sequelize.STRING(3),
            defaultValue: 'PEN'
            // Notification Delivery Status - General Code (DEVSTS, PEN - Pending, CMP - Delivered, FAL - Failed, PAR - Partially Completed)
        },
        prnotdat: {
            type: Sequelize.DATE,
            defaultValue: new Date()
            // Notification Creation Date
        },
        prnotdvd: {
            type: Sequelize.DATE
            // Notification Delivery Date
        },
        prnotcmd: {
            type: Sequelize.DATE
            // Notification Completed Date
        },
        psnotext: {
            type: Sequelize.STRING(255),
            defaultValue: ""
            // Notification External Reference
        },
        psnotscn: {
            type: Sequelize.INTEGER,
            defaultValue: 0
            // Notification Success Count
        },
        psnotfcn: {
            type: Sequelize.INTEGER,
            defaultValue: 0
            // Notification Failed Count
        },
        psnotpic: {
            type: Sequelize.STRING(50),
            defaultValue: ""
            // Notification Trigger PIC
        },
        psnotsrf: {
            type: Sequelize.STRING(100),
            defaultValue: ""
            // Schedule Reference
        },
    }, { freezeTableName: true },
        {
            indexes: [
                {
                    unique: true,
                    fields: ['prnotref', 'prnottyp', 'prnotcif']
                }
            ]
        });

    return prnotdvh;
};