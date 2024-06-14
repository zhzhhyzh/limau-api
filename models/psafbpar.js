//  Rewards Promo Code

module.exports = (sequelize, Sequelize) => {
  const psafbpar = sequelize.define("psafbpar", {
    psafbcde: {
      type: Sequelize.STRING(10),
      allowNull: false,
      // Affect Balance Code (AFBTYPE: P - Premium, I - Ice, S - Special Perils, T - Unlimited Towing, W - Windscreen, G - GAP)
    },
    psafbdsc: {
      type: Sequelize.STRING(255),
      allowNull: false
      // Affect Balance Description
    },
    psafblds: {
      type: Sequelize.STRING(255),
      // Affect Balance Local Description
    },
    psafbtyp: {
      type: Sequelize.STRING(255),
      // Affect Balance Field 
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
          fields: [
            'psafbcde'
          ]
        }
      ]
    });

  return psafbpar;
};
