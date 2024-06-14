//  Member Used Promo Code History

module.exports = (sequelize, Sequelize) => {
  const psmbrprc = sequelize.define("psmbrprc", {
    psmbruid: {
      type: Sequelize.STRING(25),
      allowNull: false
      // Member ID
    },
    psprccde: {
      type: Sequelize.STRING(50),
      allowNull: false
      // Promo Code
    },
    psprcref: {
      type: Sequelize.STRING(255),
      allowNull: false
      // Promo Code Usage Reference
    },
    psprcqid: {
      type: Sequelize.STRING(50),
      allowNull: false
      // Promo Code Redeem Quotation ID
    },
    psprcrdt: {
      type: Sequelize.DATE,
      defaultValue: new Date(),
      // Redeem Date
    },
    psprcrst: {
      type: Sequelize.STRING(10),
      defaultValue: "PEN",
      // Redeem Status
    },
    psprcrsd: {
      type: Sequelize.DATE,
      defaultValue: new Date()
      // Redeem Status Date
    },
    psprcram: {
      type: Sequelize.DECIMAL(15, 2),
      allowNull: false,
      // Promo Code Amount
    }
  }, { freezeTableName: true },
    {
      indexes: [
        {
          unique: true,
          fields: ['psmbruid', 'psprccde', 'psprcref', 'psprcqid']
        }
      ]
    });

  return psmbrprc;
};
