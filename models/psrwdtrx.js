// General Type Paramater

module.exports = (sequelize, Sequelize) => {
  const psrwdtrx = sequelize.define("psrwdtrx",
    {
      psrwmuid: {
        type: Sequelize.STRING(255),
        allowNull: false
        // Rewards Member ID
      },
      psrwaccn: {
        type: Sequelize.STRING(100),
        allowNull: false
        // Account Number
      },
      psrwpoid: {
        type: Sequelize.STRING(100),
        defaultValue: '',
        // Policy UID 
      },
      pstrxref: {
        type: Sequelize.STRING(100),
        allowNull: false,
        // Transaction Reference
      },
      pstrxtcd: {
        type: Sequelize.STRING(10),
        allowNull: false,
        // Transaction Code
      },
      pstrxamt: {
        type: Sequelize.DECIMAL(15, 2),
        allowNull: false,
        // Transaction Amount
      },
      pstrxdat: {
        type: Sequelize.DATE,
        defaultValue: new Date(),
        // Transaction Date
      },
      pstrxsts: {
        type: Sequelize.STRING(10),
        defaultValue: 'C'
        // Transaction Status (General Code - TSTATUS)
      },
      pstrxstd: {
        type: Sequelize.DATE,
        defaultValue: new Date()
        // Transaction Status Date Time
      },
      pstrxran: {
        type: Sequelize.STRING(100)
        // Related Account Number
      },
      pstrxean: {
        type: Sequelize.STRING(100)
        // External Account Number
      },
      pstrxatp: {
        type: Sequelize.STRING(10)
        // External Account Type
      },
      pstrxaud: {
        type: Sequelize.STRING(100)
        // Authorization Reference Number
      },
      pstrxrmk: {
        type: Sequelize.TEXT
        // Remarks
      },
      pstrxutz: {
        type: Sequelize.DECIMAL(15, 2)
        // Utilization
      },
      pstrxexp: {
        type: Sequelize.DATE
        // Expiry Date
      },
      pstrxerb: {
        type: Sequelize.DECIMAL(15, 2),
        defaultValue: 0
        // Earned Running Balance
      },
      pstrxurb: {
        type: Sequelize.DECIMAL(15, 2),
        defaultValue: 0
        // UnEarned Running Balance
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
          fields: ['pstrxref']
        }
      ]
    });

  return psrwdtrx;
};