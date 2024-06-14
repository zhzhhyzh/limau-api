// Pricing Plan Parameter

module.exports = (sequelize, Sequelize) => {
  const pspripar = sequelize.define("pspripar", {
    pspricde: {
      type: Sequelize.STRING(10),
      allowNull: false
      // Pricing Plan Code
    },
    pspridsc: {
      type: Sequelize.STRING(255),
      allowNull: false,
      // Pricing Plan Description
    },
    psprilds: {
      type: Sequelize.STRING(255),
      allowNull: false,
      // Pricing Plan Local Description
    },
    pspriamt: {
      type: Sequelize.DECIMAL(25, 5),
      defaultValue: 0
      // Pricing Plan Base Price
    },
    pspripmt: {
      type: Sequelize.DECIMAL(25, 5),
      defaultValue: 0
      // Pricing Plan Package Price
    },
    psprists: {
      type: Sequelize.STRING(1),
      defaultValue: "Y"
      // Pricing Plan Status (YESORNO)
    },
    psprityp: {
      type: Sequelize.STRING(10),
      allowNull: false
      // Pricing Plan Type (PLNTYPE: M - Monthly, Y - Yearly)
    },
    pspritya: {
      type: Sequelize.INTEGER,
      allowNull: false
      // Pricing Plan Value (1M - 1 Month, 1Y - 1 Year)
    },
    crtuser: {
      type: Sequelize.STRING(255)
      // Creation User
    },
    mntuser: {
      type: Sequelize.STRING(255)
      // Last Maint User
    }
  }, { freezeTableName: true },
    {
      indexes: [
        {
          unique: true,
          fields: ['pspricde']
        }
      ]
    });

  return pspripar;
};