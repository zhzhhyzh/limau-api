// Member's Vehicle

module.exports = (sequelize, Sequelize) => {
    const psmbrveh = sequelize.define("psmbrveh", {
        psvehnme: {
            type: Sequelize.STRING(255),
            allowNull: false
            // Vehicle Name
        },
        psmbruid: {
            type: Sequelize.STRING(255),
            allowNull: false
            // Creator ID (LIMAU User ID) or i2go BP ID (Website)
        },
        pspsruid: {
            type: Sequelize.STRING(255),
            defaultValue: ""
            // Purchaser ID (i2go BP ID)
        },
        psownuid: {
            type: Sequelize.STRING(255),
            defaultValue: ""
            // Owner ID (i2go BP ID)
        },
        psmdruid: {
            type: Sequelize.STRING(255),
            defaultValue: ""
            // Main Driver ID (i2go BP ID)
        },
        psmbrvid: {
            type: Sequelize.STRING(255),
            allowNull: false
            // Vehicle System ID (i2go Vehicle ID)
        },
        psmbriid: {
            type: Sequelize.STRING(255),
            defaultValue: ""
            // Incomplete Order ID (i2go)
        },
        psvehpol: {
            type: Sequelize.STRING(255),
            defaultValue: ""
            // Policy ID (i2go)
        },
        psvehrat: {
            type: Sequelize.STRING(1),
            defaultValue: "N"
            // Incomplete Order Rated ? (YESORNO)
        },
        psvehfav: {
            type: Sequelize.STRING(1),
            defaultValue: "N"
            // Vehicle Default Indicator
        },
        psvehact: {
            type: Sequelize.STRING(1),
            defaultValue: "N"
            // Vehicle Active Indicator
        },
        psvehbtp: {
            type: Sequelize.STRING(10),
            defaultValue: "SDN"
            // Vehicle Body Type
        },
        psvehclr: {
            type: Sequelize.STRING(10),
            defaultValue: "BLK"
            // Vehicle Color
        },
        psvehmke: {
            type: Sequelize.STRING(255),
            defaultValue: ""
            // Vehicle Car Make
        },
        psvehmdl: {
            type: Sequelize.STRING(255),
            defaultValue: ""
            // Vehicle Car Model
        },
        psvehvar: {
            type: Sequelize.STRING(255),
            defaultValue: ""
            // Vehicle Variant
        },
        psvehyer: {
            type: Sequelize.STRING(10),
            defaultValue: ""
            // Vehicle Year of Manufacturer
        },
        psvehchs: {
            type: Sequelize.STRING(255),
            defaultValue: ""
            // Vehicle Car Chassis Number
        },
        psvehcpl: {
            type: Sequelize.STRING(255),
            defaultValue: ""
            // Vehicle Car Plate Number
        },
        psvehnnm: {
            type: Sequelize.STRING(255),
            defaultValue: ""
            // Vehicle Nick Name
        },
        psvehnvc: {
            type: Sequelize.STRING(255),
            defaultValue: ""
            // Vehicle NVIC Number
        }
    }, { freezeTableName: true },
        {
            indexes: [
                {
                    unique: true,
                    fields: ['psmbruid', 'pspsruid', 'psmdruid', 'psmbrvid', 'psmbriid', 'psvehcpl', 'psvehchn', 'psvehnme']
                }
            ]
        });

    return psmbrveh;
};