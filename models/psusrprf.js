// Back Office User Table

module.exports = (sequelize, Sequelize) => {
    const psusrprf = sequelize.define("psusrprf", {
        psusrunm: {
            type: Sequelize.STRING(255),
            unique: true,
            allowNull: false
            // Username
        },
        psusrnam: {
            type: Sequelize.STRING(255),
            allowNull: false
            // Name
        },
        psusreml: {
            type: Sequelize.STRING(255)
            // Email Address
        },
        psusrpwd: {
            type: Sequelize.STRING(255),
            allowNull: false
            // Password
        },
        psusrsts: {
            type: Sequelize.STRING(1),
            defaultvalue: true
            // Account Status - General Code (USRSTS, A - Active, L - Locked , C - Closed, E-Expired)
        },
        psusrtyp: {
            type: Sequelize.STRING(10),
            allowNull: false
            // User Type - General Code (USRTYP, ADM - Admin, MBR - Member)
        },
        psusrctc: {
            type: Sequelize.STRING(10),
            defaultValue: "60"
            // Country Code
        },
        psusrraw: {
            type: Sequelize.STRING(30),
            // Phone Number (raw)
        },
        psusrphn: {
            type: Sequelize.STRING(30)
            // HP Number (Formatted)
        },
        psusrstd: {
            type: Sequelize.DATE
            // Status Change Date
        },
        pspwdatm: {
            type: Sequelize.INTEGER,
            defaultValue: 0
            // Password Attempts
        },
        pschgpwd: {
            type: Sequelize.BOOLEAN,
            defaultValue: true
            // Change Password Flag
        },
        pstfacde: {
            type: Sequelize.STRING(100),
            defaultValue: ''
            // Two Factor Code
        },
        pstfarec: {
            type: Sequelize.STRING(100),
            defaultValue: ''
            // Two Factor Recovery Code
        },
        pstfaact: {
            type: Sequelize.BOOLEAN,
            defaultValue: false
            // Two Factor Activated?
        },
        psfstlgn: {
            type: Sequelize.BOOLEAN,
            defaultValue: true
            // First Login Flag
        },
        psusrrol: {
            type: Sequelize.STRING(3),
            defaultValue: "MBR"
            //User Role - General Code(USRROLE)
            //ADM - Admin, BO - Back Office, MBR - Member
        },
        psapptkn: {
            type: Sequelize.STRING(50)
            // Current App/Web Token (Push Notification)
        },
        psmsgurd: {
            type: Sequelize.STRING(1),
            defaultValue: "N"
            // Unread Messages
        },
        psmbrpid: {
            type: Sequelize.STRING(255),
            defaultValue: ""
            // Policy System ID
        },
        psmbruid: {
            type: Sequelize.STRING(25),
            defaultValue: ""
            // Limau Member ID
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
                    fields: ['psusrunm']
                }
            ]
        });

    return psusrprf;
};