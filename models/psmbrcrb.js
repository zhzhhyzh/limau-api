//  Member Credits Utilization Header

module.exports = (sequelize, Sequelize) => {
  const psmbrcrb = sequelize.define("psmbrcrb", {
    pscrdref: {
      type: Sequelize.STRING(255),
      allowNull: false
      // Credit Usage Reference
    },
    pstrxref: {
      type: Sequelize.STRING(255),
      allowNull: false
      // Transaction Reference
    },
    pstrxamt: {
      type: Sequelize.DECIMAL(15, 2),
      allowNull: false
      // Transaction Amount
    }
  }, { freezeTableName: true },
    {
      indexes: [
        {
          unique: true,
          fields: ['pscrdref', 'pstrxref']
        }
      ]
    });

  return psmbrcrb;
};
