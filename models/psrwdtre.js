// Transaction Expiry File

module.exports = (sequelize, Sequelize) => {
  const psrwdtre = sequelize.define("psrwdtre",
    {
      psrwaccn: {
        type: Sequelize.STRING(100),
        allowNull: false
        // Account Number
      },
      pstrxref: {
        type: Sequelize.STRING(100),
        allowNull: false,
        // Transaction Reference
      },
      pstrxamt: {
        type: Sequelize.DECIMAL(15, 2),
        allowNull: false,
        // Transaction Amount - Original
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
      },
      pstrxexp: {
        type: Sequelize.DATE
        // Expiry Date
      },
      pstreuor: {
        type: Sequelize.STRING(255),
        defaultValue: ""
        // Usage Order Reference Number
      }
    }, { freezeTableName: true },
    {
      indexes: [
        {
          unique: true,
          fields: ['psrwaccn', 'pstrxref']
        }
      ]
    });

  return psrwdtre;
};