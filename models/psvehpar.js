// Vehicle Parameter

module.exports = (sequelize, Sequelize) => {
    const psvehpar = sequelize.define("psvehpar", {
        psbdytyp: {
            type: Sequelize.STRING(10),
            allowNull: false
            // Body Type (BDYTYPE: SDN - Sedan, MPV - Multi Purpose Vehicle)
        },
        psbdyclr: {
            type: Sequelize.STRING(10),
            allowNull: false
            // Vehicle Color (BDYCLR: RED - Red, BLU - Blue, DFT - Default)
        },
        psclrcde: {
            type: Sequelize.STRING(255),
            allowNull: false
            // Vehicle Color Code 
        },
        psdocfnm: {
            type: Sequelize.STRING(100),
            allowNull: false
            // Vehicle Image
        },
    }, { freezeTableName: true },
        {
            indexes: [
                {
                    unique: true,
                    fields: ['psbdytyp', 'psbdyclr']
                }
            ]
        });

    return psvehpar;
};