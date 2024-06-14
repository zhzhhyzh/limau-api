// Notification Template Table

module.exports = (sequelize, Sequelize) => {
    const psjobpar = sequelize.define("psjobpar", {
        psjobcde: {
            type: Sequelize.STRING(10),
            allowNull: false
            // Job Code
        },
        psjobdsc: {
            type: Sequelize.STRING(255),
            allowNull: false
            // Job Description
        },
        psjobsth: {
            type: Sequelize.STRING(10),
            allowNull: false
            // Job Start Hour
        },
        psjobstm: {
            type: Sequelize.STRING(10),
            defaultValue: "*"
            // Job Start Minute
        },
        psnotist: {
            type: Sequelize.STRING(1),
            defaultValue: 'Y'
            // Active Job ? (YESORNO)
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
                    fields: ['psjobcde', 'psnotist']
                }
            ]
        });

    return psjobpar;
};