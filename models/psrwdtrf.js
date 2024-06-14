// Transaction Expiry Sub File

module.exports = (sequelize, Sequelize) => {
  const psrwdtrf = sequelize.define("psrwdtrf",
    {
      pstrxref: {
        type: Sequelize.STRING(100),
        allowNull: false,
        // Transaction Reference
      },
      pstrxcbl: {
        type: Sequelize.DECIMAL(15, 2),
        allowNull: false,
        // Transaction Amount - Pending Expired
      },
      pstrxdat: {
        type: Sequelize.DATE,
        defaultValue: new Date(),
        // Transaction Date
      }
    }, { freezeTableName: true },
    {
      indexes: [
        {
          unique: true,
          fields: ['pstrxref']
        }
      ]
    });

  return psrwdtrf;
};