//  Member Credits Utilization Header

module.exports = (sequelize, Sequelize) => {
  const psmbrcrd = sequelize.define("psmbrcrd", {
    psmbruid: {
      type: Sequelize.STRING(25),
      allowNull: false
      // Member ID
    },
    psmbriid: {
      type: Sequelize.STRING(255),
      allowNull: false
      // Order ID
    },
    pscrdref: {
      type: Sequelize.STRING(255),
      allowNull: false
      // Credit Usage Reference
    },
    pscrdamt: {
      type: Sequelize.DECIMAL(15, 2),
      allowNull: false
      // Credit Usage Amount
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
    }
  }, { freezeTableName: true },
    {
      indexes: [
        {
          unique: true,
          fields: ['psmbruid', 'psmbriid', 'pscrdref']
        }
      ]
    });

  return psmbrcrd;
};
